import type { Prisma, Role, VerificationStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function getAdminOverviewStats() {
  const [
    totalUsers,
    totalProviders,
    totalHirers,
    pendingVerifications,
    totalBookings,
    completedBookings,
    ratingAgg,
    pendingProviders,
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
  ]);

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
      select: {
        id: true,
        type: true,
        city: true,
        locality: true,
        experienceYears: true,
        rateAmount: true,
        rateUnit: true,
        verificationStatus: true,
        createdAt: true,
        user: {
          select: { name: true, image: true, email: true },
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
