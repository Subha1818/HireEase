import type { VerificationStatus } from "@prisma/client";
import { getBookingsForUser, type SafeBookingView } from "@/lib/bookings";
import { prisma } from "@/lib/prisma";

export interface HirerOverviewData {
  userName: string | null;
  stats: {
    pending: number;
    active: number;
    completed: number;
  };
  recentBookings: SafeBookingView[];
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
  upcomingBookings: SafeBookingView[];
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
  const active = bookings.filter((b) => b.status === "ACCEPTED").length;
  const completed = bookings.filter((b) => b.status === "COMPLETED").length;

  return {
    userName: user?.name ?? null,
    stats: { pending, active, completed },
    recentBookings: bookings.slice(0, 5),
  };
}

export async function getProviderOverview(
  userId: string
): Promise<ProviderOverviewData> {
  const [user, bookings] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        name: true,
        providerProfile: {
          select: {
            id: true,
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
  ]);

  const pending = bookings.filter((b) => b.status === "PENDING").length;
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
    hasProfile: Boolean(user?.providerProfile),
    isAvailable: user?.providerProfile?.isAvailable ?? false,
    verificationStatus: user?.providerProfile?.verificationStatus ?? null,
    rejectionReason: user?.providerProfile?.rejectionReason ?? null,
    ratingAvg: user?.providerProfile?.ratingAvg ?? 0,
    ratingCount: user?.providerProfile?.ratingCount ?? 0,
    stats: {
      pending,
      active: accepted.length,
      completed,
    },
    upcomingBookings,
  };
}
