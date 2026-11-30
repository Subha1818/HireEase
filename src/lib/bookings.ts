import type {
  BookingStatus,
  Engagement,
  ProviderType,
  RateUnit,
  Role,
} from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { BookingRequestInput } from "@/lib/validations/booking";

export class BookingRuleError extends Error {
  fieldErrors?: Record<string, string>;

  constructor(message: string, fieldErrors?: Record<string, string>) {
    super(message);
    this.name = "BookingRuleError";
    this.fieldErrors = fieldErrors;
  }
}

export interface BookingTimelineEvent {
  id: string;
  fromStatus: BookingStatus | null;
  toStatus: BookingStatus;
  note: string | null;
  createdAt: Date;
  actorRole: "HIRER" | "PROVIDER";
}

export interface SafeBookingView {
  id: string;
  status: BookingStatus;
  engagement: Engagement;
  startDate: Date;
  endDate: Date | null;
  workDays: string[];
  startTime: string;
  endTime: string;
  locality: string;
  city: string;
  message: string | null;
  rateAmountSnapshot: number;
  rateUnitSnapshot: RateUnit;
  providerNote: string | null;
  respondedAt: Date | null;
  completedAt: Date | null;
  cancelledAt: Date | null;
  cancelledByRole: Role | null;
  createdAt: Date;
  viewerRole: "HIRER" | "PROVIDER";
  contactUnlocked: boolean;
  // Unlocked only when ACCEPTED or COMPLETED
  address?: string;
  counterparty: {
    name: string | null;
    image: string | null;
    phone?: string | null;
  };
  provider: {
    id: string;
    type: ProviderType;
    headline: string;
  };
  events?: BookingTimelineEvent[];
  review?: {
    id: string;
    rating: number;
    comment: string | null;
    providerReply: string | null;
    repliedAt: Date | null;
    createdAt: Date;
    isHidden: boolean;
  } | null;
}

function formatDateLabel(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function parseDateStart(dateStr: string): Date {
  return new Date(`${dateStr}T00:00:00.000Z`);
}

function isContactUnlocked(status: BookingStatus): boolean {
  return status === "ACCEPTED" || status === "COMPLETED";
}

export async function createBookingRequest(
  hirerUserId: string,
  providerProfileId: string,
  input: BookingRequestInput
): Promise<{ bookingId: string }> {
  const hirer = await prisma.user.findUnique({
    where: { id: hirerUserId },
    select: { id: true, role: true, onboardingComplete: true },
  });

  if (!hirer || !hirer.onboardingComplete || hirer.role !== "HIRER") {
    throw new BookingRuleError(
      "Only hirer accounts with completed onboarding can send hire requests."
    );
  }

  const provider = await prisma.providerProfile.findUnique({
    where: { id: providerProfileId },
    select: {
      id: true,
      userId: true,
      isAvailable: true,
      verificationStatus: true,
      availableDays: true,
      availableFrom: true,
      availableTo: true,
      rateAmount: true,
      rateUnit: true,
    },
  });

  if (!provider) {
    throw new BookingRuleError("Provider profile not found.");
  }

  if (provider.verificationStatus !== "VERIFIED") {
    throw new BookingRuleError(
      "This provider is not verified yet and cannot accept new requests."
    );
  }

  if (!provider.isAvailable) {
    throw new BookingRuleError(
      "This provider is currently paused and not accepting new requests."
    );
  }

  if (provider.userId === hirerUserId) {
    throw new BookingRuleError("You cannot send a booking request to yourself.");
  }

  const activeExisting = await prisma.booking.findFirst({
    where: {
      hirerId: hirerUserId,
      providerProfileId,
      status: { in: ["PENDING", "ACCEPTED"] },
    },
    select: { id: true },
  });

  if (activeExisting) {
    throw new BookingRuleError(
      "You already have an active request or booking with this provider."
    );
  }

  const pendingCount = await prisma.booking.count({
    where: {
      hirerId: hirerUserId,
      status: "PENDING",
    },
  });

  if (pendingCount >= 5) {
    throw new BookingRuleError(
      "You can have at most 5 pending requests at a time. Cancel or wait for existing requests first."
    );
  }

  const startDate = parseDateStart(input.startDate);
  const todayStart = parseDateStart(new Date().toISOString().slice(0, 10));
  if (startDate < todayStart) {
    throw new BookingRuleError("Start date cannot be in the past.", {
      startDate: "Start date cannot be in the past.",
    });
  }

  const endDateStr = input.endDate?.trim() || "";
  const endDate = endDateStr ? parseDateStart(endDateStr) : null;

  if (input.engagement === "ONE_TIME" && !endDate) {
    throw new BookingRuleError("End date is required for a one-time booking.", {
      endDate: "End date is required for a one-time booking.",
    });
  }

  if (endDate && endDate <= startDate) {
    throw new BookingRuleError("End date must be after start date.", {
      endDate: "End date must be after start date.",
    });
  }

  if (input.startTime >= input.endTime) {
    throw new BookingRuleError("End time must be after start time.", {
      endTime: "End time must be after start time.",
    });
  }

  const providerDays = new Set(provider.availableDays);
  const invalidDay = input.workDays.find((d) => !providerDays.has(d));
  if (invalidDay) {
    throw new BookingRuleError(
      "Selected work days must match the provider's available days.",
      {
        workDays: `Provider is not available on ${invalidDay}.`,
      }
    );
  }

  if (
    input.startTime < provider.availableFrom ||
    input.endTime > provider.availableTo
  ) {
    throw new BookingRuleError(
      `Shift hours must be within ${provider.availableFrom} to ${provider.availableTo}.`,
      {
        startTime: `Must be within ${provider.availableFrom} to ${provider.availableTo}.`,
      }
    );
  }

  const created = await prisma.$transaction(async (tx) => {
    const booking = await tx.booking.create({
      data: {
        hirerId: hirerUserId,
        providerProfileId: provider.id,
        status: "PENDING",
        engagement: input.engagement,
        startDate,
        endDate,
        workDays: input.workDays,
        startTime: input.startTime,
        endTime: input.endTime,
        address: input.address,
        locality: input.locality,
        city: input.city,
        message: input.message || null,
        rateAmountSnapshot: provider.rateAmount,
        rateUnitSnapshot: provider.rateUnit,
      },
      select: { id: true },
    });

    await tx.bookingEvent.create({
      data: {
        bookingId: booking.id,
        actorId: hirerUserId,
        fromStatus: null,
        toStatus: "PENDING",
        note: input.message || null,
      },
    });

    return booking;
  });

  return { bookingId: created.id };
}

export async function transitionBookingStatus(
  bookingId: string,
  actorUserId: string,
  toStatus: "ACCEPTED" | "REJECTED" | "CANCELLED" | "COMPLETED",
  note?: string
): Promise<{ bookingId: string; status: BookingStatus }> {
  const cleanNote = note?.trim() || null;

  return prisma.$transaction(async (tx) => {
    const booking = await tx.booking.findUnique({
      where: { id: bookingId },
      include: {
        providerProfile: {
          select: { id: true, userId: true },
        },
      },
    });

    if (!booking) {
      throw new BookingRuleError("Booking not found.");
    }

    const isHirer = booking.hirerId === actorUserId;
    const isProvider = booking.providerProfile.userId === actorUserId;

    if (!isHirer && !isProvider) {
      throw new BookingRuleError(
        "You do not have permission to update this booking."
      );
    }

    const fromStatus = booking.status;
    const updateData: {
      status: BookingStatus;
      respondedAt?: Date;
      completedAt?: Date;
      cancelledAt?: Date;
      cancelledByRole?: Role;
      providerNote?: string | null;
    } = { status: toStatus };

    if (fromStatus === "PENDING" && (toStatus === "ACCEPTED" || toStatus === "REJECTED")) {
      if (!isProvider) {
        throw new BookingRuleError(
          "Only the provider can accept or reject a pending request."
        );
      }

      if (toStatus === "ACCEPTED") {
        // Check overlapping ACCEPTED bookings for this provider
        const acceptedBookings = await tx.booking.findMany({
          where: {
            providerProfileId: booking.providerProfileId,
            status: "ACCEPTED",
            id: { not: booking.id },
          },
          select: {
            id: true,
            startDate: true,
            endDate: true,
            workDays: true,
            startTime: true,
            endTime: true,
          },
        });

        const newStart = booking.startDate.getTime();
        const newEnd = booking.endDate
          ? booking.endDate.getTime()
          : Number.POSITIVE_INFINITY;

        for (const existing of acceptedBookings) {
          const exStart = existing.startDate.getTime();
          const exEnd = existing.endDate
            ? existing.endDate.getTime()
            : Number.POSITIVE_INFINITY;

          const datesOverlap = exStart <= newEnd && newStart <= exEnd;
          if (!datesOverlap) continue;

          const daysOverlap = existing.workDays.some((d) =>
            booking.workDays.includes(d)
          );
          if (!daysOverlap) continue;

          const timeOverlap =
            existing.startTime < booking.endTime &&
            booking.startTime < existing.endTime;
          if (!timeOverlap) continue;

          const rangeText = existing.endDate
            ? `${formatDateLabel(existing.startDate)} to ${formatDateLabel(existing.endDate)}`
            : `${formatDateLabel(existing.startDate)} (ongoing)`;

          throw new BookingRuleError(
            `Schedule conflict with an accepted booking (${rangeText}, ${existing.startTime}–${existing.endTime}).`
          );
        }
      } else {
        updateData.providerNote = cleanNote;
      }

      updateData.respondedAt = new Date();
    } else if (fromStatus === "PENDING" && toStatus === "CANCELLED") {
      if (!isHirer) {
        throw new BookingRuleError(
          "Only the hirer can cancel a pending request."
        );
      }
      updateData.cancelledAt = new Date();
      updateData.cancelledByRole = "HIRER";
    } else if (fromStatus === "ACCEPTED" && toStatus === "CANCELLED") {
      updateData.cancelledAt = new Date();
      updateData.cancelledByRole = isProvider ? "PROVIDER" : "HIRER";
      if (isProvider && cleanNote) {
        updateData.providerNote = cleanNote;
      }
    } else if (fromStatus === "ACCEPTED" && toStatus === "COMPLETED") {
      if (new Date() < booking.startDate) {
        throw new BookingRuleError(
          "A booking can only be marked completed after its start date has passed."
        );
      }
      updateData.completedAt = new Date();
    } else {
      throw new BookingRuleError(
        `Cannot transition booking from ${fromStatus} to ${toStatus}.`
      );
    }

    await tx.booking.update({
      where: { id: booking.id },
      data: updateData,
    });

    await tx.bookingEvent.create({
      data: {
        bookingId: booking.id,
        actorId: actorUserId,
        fromStatus,
        toStatus,
        note: cleanNote,
      },
    });

    return { bookingId: booking.id, status: toStatus };
  });
}

function mapBookingToSafeView(
  row: {
    id: string;
    hirerId: string;
    status: BookingStatus;
    engagement: Engagement;
    startDate: Date;
    endDate: Date | null;
    workDays: string[];
    startTime: string;
    endTime: string;
    address: string;
    locality: string;
    city: string;
    message: string | null;
    rateAmountSnapshot: number;
    rateUnitSnapshot: RateUnit;
    providerNote: string | null;
    respondedAt: Date | null;
    completedAt: Date | null;
    cancelledAt: Date | null;
    cancelledByRole: Role | null;
    createdAt: Date;
    hirer: {
      id: string;
      name: string | null;
      image: string | null;
      phone: string | null;
    };
    providerProfile: {
      id: string;
      userId: string;
      type: ProviderType;
      headline: string;
      user: {
        id: string;
        name: string | null;
        image: string | null;
        phone: string | null;
      };
    };
    events?: Array<{
      id: string;
      actorId: string;
      fromStatus: BookingStatus | null;
      toStatus: BookingStatus;
      note: string | null;
      createdAt: Date;
    }>;
    review?: {
      id: string;
      rating: number;
      comment: string | null;
      providerReply: string | null;
      repliedAt: Date | null;
      createdAt: Date;
      isHidden: boolean;
    } | null;
  },
  viewerUserId: string
): SafeBookingView {
  const viewerRole: "HIRER" | "PROVIDER" =
    row.providerProfile.userId === viewerUserId ? "PROVIDER" : "HIRER";
  const unlocked = isContactUnlocked(row.status);

  const counterparty =
    viewerRole === "HIRER"
      ? {
          name: row.providerProfile.user.name,
          image: row.providerProfile.user.image,
          ...(unlocked ? { phone: row.providerProfile.user.phone } : {}),
        }
      : {
          name: unlocked ? row.hirer.name : `Household in ${row.locality}`,
          image: unlocked ? row.hirer.image : null,
          ...(unlocked ? { phone: row.hirer.phone } : {}),
        };

  return {
    id: row.id,
    status: row.status,
    engagement: row.engagement,
    startDate: row.startDate,
    endDate: row.endDate,
    workDays: row.workDays,
    startTime: row.startTime,
    endTime: row.endTime,
    locality: row.locality,
    city: row.city,
    message: row.message,
    rateAmountSnapshot: row.rateAmountSnapshot,
    rateUnitSnapshot: row.rateUnitSnapshot,
    providerNote: row.providerNote,
    respondedAt: row.respondedAt,
    completedAt: row.completedAt,
    cancelledAt: row.cancelledAt,
    cancelledByRole: row.cancelledByRole,
    createdAt: row.createdAt,
    viewerRole,
    contactUnlocked: unlocked,
    ...(unlocked ? { address: row.address } : {}),
    counterparty,
    provider: {
      id: row.providerProfile.id,
      type: row.providerProfile.type,
      headline: row.providerProfile.headline,
    },
    ...(row.events
      ? {
          events: row.events.map((ev) => ({
            id: ev.id,
            fromStatus: ev.fromStatus,
            toStatus: ev.toStatus,
            note: ev.note,
            createdAt: ev.createdAt,
            actorRole:
              ev.actorId === row.providerProfile.userId ? "PROVIDER" : "HIRER",
          })),
        }
      : {}),
    ...(row.review !== undefined ? { review: row.review } : {}),
  };
}

export async function getBookingsForUser(
  userId: string
): Promise<SafeBookingView[]> {
  const rows = await prisma.booking.findMany({
    where: {
      OR: [{ hirerId: userId }, { providerProfile: { userId } }],
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      hirerId: true,
      status: true,
      engagement: true,
      startDate: true,
      endDate: true,
      workDays: true,
      startTime: true,
      endTime: true,
      address: true,
      locality: true,
      city: true,
      message: true,
      rateAmountSnapshot: true,
      rateUnitSnapshot: true,
      providerNote: true,
      respondedAt: true,
      completedAt: true,
      cancelledAt: true,
      cancelledByRole: true,
      createdAt: true,
      hirer: {
        select: { id: true, name: true, image: true, phone: true },
      },
      providerProfile: {
        select: {
          id: true,
          userId: true,
          type: true,
          headline: true,
          user: {
            select: { id: true, name: true, image: true, phone: true },
          },
        },
      },
    },
  });

  return rows.map((row) => mapBookingToSafeView(row, userId));
}

export async function getBookingByIdForUser(
  bookingId: string,
  userId: string
): Promise<SafeBookingView | null> {
  if (!bookingId || bookingId.length > 64) return null;

  const row = await prisma.booking.findUnique({
    where: { id: bookingId },
    select: {
      id: true,
      hirerId: true,
      status: true,
      engagement: true,
      startDate: true,
      endDate: true,
      workDays: true,
      startTime: true,
      endTime: true,
      address: true,
      locality: true,
      city: true,
      message: true,
      rateAmountSnapshot: true,
      rateUnitSnapshot: true,
      providerNote: true,
      respondedAt: true,
      completedAt: true,
      cancelledAt: true,
      cancelledByRole: true,
      createdAt: true,
      hirer: {
        select: { id: true, name: true, image: true, phone: true },
      },
      providerProfile: {
        select: {
          id: true,
          userId: true,
          type: true,
          headline: true,
          user: {
            select: { id: true, name: true, image: true, phone: true },
          },
        },
      },
      events: {
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          actorId: true,
          fromStatus: true,
          toStatus: true,
          note: true,
          createdAt: true,
        },
      },
      review: {
        select: {
          id: true,
          rating: true,
          comment: true,
          providerReply: true,
          repliedAt: true,
          createdAt: true,
          isHidden: true,
        },
      },
    },
  });

  if (!row) return null;

  const isParticipant =
    row.hirerId === userId || row.providerProfile.userId === userId;
  if (!isParticipant) return null;

  return mapBookingToSafeView(row, userId);
}

export async function getActiveBookingForHirerAndProvider(
  hirerUserId: string,
  providerProfileId: string
): Promise<{ id: string; status: BookingStatus } | null> {
  return prisma.booking.findFirst({
    where: {
      hirerId: hirerUserId,
      providerProfileId,
      status: { in: ["PENDING", "ACCEPTED"] },
    },
    select: { id: true, status: true },
  });
}

export async function getPendingBookingsCountForProvider(
  providerUserId: string
): Promise<number> {
  return prisma.booking.count({
    where: {
      providerProfile: { userId: providerUserId },
      status: "PENDING",
    },
  });
}
