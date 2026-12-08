import type { VerificationStatus } from "@prisma/client";
import { getBookingsForUser, type SafeBookingView } from "@/lib/bookings";
import { prisma } from "@/lib/prisma";
import { getReviewsForProviderDashboard, type PublicReviewItem } from "@/lib/reviews";

export interface HirerOverviewData {
  userName: string | null;
  stats: {
    pending: number;
    active: number;
    completed: number;
  };
  nextBooking: SafeBookingView | null;
  recentBookings: SafeBookingView[];
}

export interface ProfileCompletenessItem {
  label: string;
  done: boolean;
}

export interface ProviderOverviewData {
  userName: string | null;
  hasProfile: boolean;
  isAvailable: boolean;
  verificationStatus: VerificationStatus | null;
  rejectionReason: string | null;
  ratingAvg: number;
  ratingCount: number;
  stats: {
    pending: number;
    active: number;
    completed: number;
  };
  latestPendingBookingId: string | null;
  completeness: {
    percent: number;
    items: ProfileCompletenessItem[];
  };
  upcomingBookings: SafeBookingView[];
  latestReviews: PublicReviewItem[];
}

export async function getHirerOverview(
  userId: string
): Promise<HirerOverviewData> {
  const [user, bookings] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: { name: true },
    }),
    getBookingsForUser(userId),
  ]);

  const pending = bookings.filter((b) => b.status === "PENDING").length;
  const accepted = bookings.filter((b) => b.status === "ACCEPTED");
  const completed = bookings.filter((b) => b.status === "COMPLETED").length;

  const nowMs = Date.now() - 24 * 60 * 60 * 1000;
  const sortedAccepted = [...accepted].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );
  const nextBooking =
    sortedAccepted.find((b) => new Date(b.startDate).getTime() >= nowMs) ??
    sortedAccepted[0] ??
    null;

  return {
    userName: user?.name ?? null,
    stats: {
      pending,
      active: accepted.length,
      completed,
    },
    nextBooking,
    recentBookings: bookings.slice(0, 5),
  };
}

export async function getProviderOverview(
  userId: string
): Promise<ProviderOverviewData> {
  const [user, bookings, reviewsData] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        name: true,
        providerProfile: {
          select: {
            id: true,
            type: true,
            headline: true,
            bio: true,
            locality: true,
            city: true,
            languages: true,
            availableDays: true,
            licenseType: true,
            vehicleTypes: true,
            services: true,
            isAvailable: true,
            verificationStatus: true,
            rejectionReason: true,
            ratingAvg: true,
            ratingCount: true,
          },
        },
      },
    }),
    getBookingsForUser(userId),
    getReviewsForProviderDashboard(userId),
  ]);

  const profile = user?.providerProfile;

  const completenessItems: ProfileCompletenessItem[] = profile
    ? [
        { label: "Headline & bio", done: Boolean(profile.headline && profile.bio) },
        {
          label: "City & locality",
          done: Boolean(profile.city && profile.locality),
        },
        {
          label: "Languages spoken",
          done: profile.languages.length > 0,
        },
        {
          label: "Weekly schedule",
          done: profile.availableDays.length > 0,
        },
        profile.type === "DRIVER"
          ? {
              label: "License & vehicle types",
              done: Boolean(
                profile.licenseType && profile.vehicleTypes.length > 0
              ),
            }
          : {
              label: "Services offered",
              done: profile.services.length > 0,
            },
      ]
    : [];

  const doneCount = completenessItems.filter((i) => i.done).length;
  const percent =
    completenessItems.length > 0
      ? Math.round((doneCount / completenessItems.length) * 100)
      : 0;

  const pendingBookings = bookings.filter((b) => b.status === "PENDING");
  const pending = pendingBookings.length;
  const accepted = bookings.filter((b) => b.status === "ACCEPTED");
  const completed = bookings.filter((b) => b.status === "COMPLETED").length;

  const upcomingBookings = [...accepted]
    .sort(
      (a, b) =>
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    )
    .slice(0, 5);

  return {
    userName: user?.name ?? null,
    hasProfile: Boolean(profile),
    isAvailable: profile?.isAvailable ?? false,
    verificationStatus: profile?.verificationStatus ?? null,
    rejectionReason: profile?.rejectionReason ?? null,
    ratingAvg: profile?.ratingAvg ?? 0,
    ratingCount: profile?.ratingCount ?? 0,
    stats: {
      pending,
      active: accepted.length,
      completed,
    },
    latestPendingBookingId: pendingBookings[0]?.id ?? null,
    completeness: {
      percent,
      items: completenessItems,
    },
    upcomingBookings,
    latestReviews: reviewsData.items.slice(0, 3),
  };
}
