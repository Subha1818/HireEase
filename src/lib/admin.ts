import type { Prisma, Role, VerificationStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

function buildLast7DaysBuckets(dates: Date[]): number[] {
  const now = new Date();
  const startOfToday = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  const buckets = Array.from({ length: 7 }, () => 0);

  for (const d of dates) {
    const dayStart = new Date(
      Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())
    );
    const diffDays = Math.round(
      (startOfToday.getTime() - dayStart.getTime()) / (1000 * 60 * 60 * 24)
    );
    const idx = 6 - diffDays;
    if (idx >= 0 && idx < 7) {
      buckets[idx] += 1;
    }
  }
  return buckets;
}

export async function getAdminOverviewStats() {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setUTCDate(sevenDaysAgo.getUTCDate() - 6);
  sevenDaysAgo.setUTCHours(0, 0, 0, 0);

  const [
    totalUsers,
    totalProviders,
    totalHirers,
    pendingVerifications,
    totalBookings,
    completedBookings,
    ratingAgg,
    pendingProviders,
    recentUserDates,
    recentProviderDates,
    recentBookingDates,
    recentPendingDates,
    bookingStatusGroups,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.providerProfile.count(),
    prisma.user.count({ where: { role: "HIRER" } }),
    prisma.providerProfile.count({ where: { verificationStatus: "PENDING" } }),
    prisma.booking.count(),
    prisma.booking.count({ where: { status: "COMPLETED" } }),
    prisma.review.aggregate({
      where: { isHidden: false },
      _avg: { rating: true },
      _count: { rating: true },
    }),
    prisma.providerProfile.findMany({
      where: { verificationStatus: "PENDING" },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        type: true,
        city: true,
        locality: true,
        experienceYears: true,
        rateAmount: true,
        rateUnit: true,
        createdAt: true,
        user: {
          select: { name: true, image: true, email: true },
        },
      },
    }),
    prisma.user.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: { createdAt: true },
    }),
    prisma.providerProfile.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: { createdAt: true },
    }),
    prisma.booking.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: { createdAt: true },
    }),
    prisma.providerProfile.findMany({
      where: {
        verificationStatus: "PENDING",
        createdAt: { gte: sevenDaysAgo },
      },
      select: { createdAt: true },
    }),
    prisma.booking.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
  ]);

  const bookingStatusCounts = {
    PENDING: 0,
    ACCEPTED: 0,
    COMPLETED: 0,
    REJECTED: 0,
    CANCELLED: 0,
  };
  for (const row of bookingStatusGroups) {
    bookingStatusCounts[row.status] = row._count.status;
  }

  return {
    totalUsers,
    totalProviders,
    totalHirers,
    pendingVerifications,
    totalBookings,
    completedBookings,
    platformRatingAvg: ratingAgg._avg.rating
      ? Number(ratingAgg._avg.rating.toFixed(2))
      : 0,
    platformRatingCount: ratingAgg._count.rating,
    pendingProviders,
    usersSparkline: buildLast7DaysBuckets(recentUserDates.map((r) => r.createdAt)),
    providersSparkline: buildLast7DaysBuckets(
      recentProviderDates.map((r) => r.createdAt)
    ),
    bookingsSparkline: buildLast7DaysBuckets(
      recentBookingDates.map((r) => r.createdAt)
    ),
    pendingSparkline: buildLast7DaysBuckets(
      recentPendingDates.map((r) => r.createdAt)
    ),
    bookingStatusCounts,
  };
}

export async function getAdminProviders(
  status: VerificationStatus,
  q = ""
) {
  const cleanQ = q.trim();
  const where: Prisma.ProviderProfileWhereInput = {
    verificationStatus: status,
    ...(cleanQ
      ? {
          OR: [
            { city: { contains: cleanQ, mode: "insensitive" } },
            { user: { name: { contains: cleanQ, mode: "insensitive" } } },
          ],
        }
      : {}),
  };

  const [items, counts] = await Promise.all([
    prisma.providerProfile.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: { name: true, image: true, email: true, phone: true },
        },
      },
    }),
    prisma.providerProfile.groupBy({
      by: ["verificationStatus"],
      _count: { verificationStatus: true },
    }),
  ]);

  const countMap: Record<VerificationStatus, number> = {
    PENDING: 0,
    VERIFIED: 0,
    REJECTED: 0,
  };
  for (const row of counts) {
    countMap[row.verificationStatus] = row._count.verificationStatus;
  }

  return { items, counts: countMap };
}

export async function getAdminProviderById(id: string) {
  if (!id || id.length > 64) return null;

  return prisma.providerProfile.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          image: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function getAdminReviews(
  visibility: "all" | "visible" | "hidden" = "all",
  q = ""
) {
  const cleanQ = q.trim();
  const where: Prisma.ReviewWhereInput = {
    ...(visibility === "visible"
      ? { isHidden: false }
      : visibility === "hidden"
      ? { isHidden: true }
      : {}),
    ...(cleanQ
      ? {
          OR: [
            { comment: { contains: cleanQ, mode: "insensitive" } },
            { hirer: { name: { contains: cleanQ, mode: "insensitive" } } },
            {
              providerProfile: {
                user: { name: { contains: cleanQ, mode: "insensitive" } },
              },
            },
          ],
        }
      : {}),
  };

  return prisma.review.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 100,
    select: {
      id: true,
      rating: true,
      comment: true,
      providerReply: true,
      isHidden: true,
      createdAt: true,
      hirer: { select: { name: true, email: true } },
      providerProfile: {
        select: {
          id: true,
          type: true,
          user: { select: { name: true } },
        },
      },
    },
  });
}

export const ADMIN_USERS_PAGE_SIZE = 15;

export async function getAdminUsers(
  rawPage = 1,
  q = "",
  roleFilter: Role | "ALL" = "ALL"
) {
  const page = Math.max(1, Math.floor(rawPage) || 1);
  const cleanQ = q.trim();

  const where: Prisma.UserWhereInput = {
    ...(roleFilter !== "ALL" ? { role: roleFilter } : {}),
    ...(cleanQ
      ? {
          OR: [
            { name: { contains: cleanQ, mode: "insensitive" } },
            { email: { contains: cleanQ, mode: "insensitive" } },
            { city: { contains: cleanQ, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const totalCount = await prisma.user.count({ where });
  const totalPages = Math.max(1, Math.ceil(totalCount / ADMIN_USERS_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const items = await prisma.user.findMany({
    where,
    orderBy: { createdAt: "desc" },
    skip: (safePage - 1) * ADMIN_USERS_PAGE_SIZE,
    take: ADMIN_USERS_PAGE_SIZE,
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      role: true,
      city: true,
      createdAt: true,
    },
  });

  return {
    items,
    totalCount,
    page: safePage,
    totalPages,
  };
}
