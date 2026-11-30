import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
export const REVIEWS_PAGE_SIZE = 5;

export class ReviewRuleError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ReviewRuleError";
  }
}

export async function recomputeProviderRating(
  tx: Prisma.TransactionClient,
  providerProfileId: string
): Promise<void> {
  const agg = await tx.review.aggregate({
    where: { providerProfileId, isHidden: false },
    _avg: { rating: true },
    _count: { rating: true },
  });

  await tx.providerProfile.update({
    where: { id: providerProfileId },
    data: {
      ratingAvg: agg._avg.rating ? Number(agg._avg.rating.toFixed(2)) : 0,
      ratingCount: agg._count.rating,
    },
  });
}

export async function createReview(
  hirerUserId: string,
  bookingId: string,
  rating: number,
  comment?: string
): Promise<{ reviewId: string }> {
  const cleanComment = comment?.trim() || null;

  return prisma.$transaction(async (tx) => {
    const booking = await tx.booking.findUnique({
      where: { id: bookingId },
      select: {
        id: true,
        hirerId: true,
        providerProfileId: true,
        status: true,
        review: { select: { id: true } },
      },
    });

    if (!booking) {
      throw new ReviewRuleError("Booking not found.");
    }

    if (booking.hirerId !== hirerUserId) {
      throw new ReviewRuleError("Only the hirer of this booking can review it.");
    }

    if (booking.status !== "COMPLETED") {
      throw new ReviewRuleError(
        "You can only review a booking after it is completed."
      );
    }

    if (booking.review) {
      throw new ReviewRuleError("This booking has already been reviewed.");
    }

    const review = await tx.review.create({
      data: {
        bookingId: booking.id,
        hirerId: hirerUserId,
        providerProfileId: booking.providerProfileId,
        rating,
        comment: cleanComment,
      },
      select: { id: true },
    });

    await recomputeProviderRating(tx, booking.providerProfileId);

    return { reviewId: review.id };
  });
}

export async function updateReview(
  hirerUserId: string,
  reviewId: string,
  rating: number,
  comment?: string
): Promise<{ reviewId: string }> {
  const cleanComment = comment?.trim() || null;

  return prisma.$transaction(async (tx) => {
    const review = await tx.review.findUnique({
      where: { id: reviewId },
      select: {
        id: true,
        hirerId: true,
        providerProfileId: true,
        createdAt: true,
      },
    });

    if (!review) {
      throw new ReviewRuleError("Review not found.");
    }

    if (review.hirerId !== hirerUserId) {
      throw new ReviewRuleError("You can only edit your own review.");
    }

    if (Date.now() - review.createdAt.getTime() > SEVEN_DAYS_MS) {
      throw new ReviewRuleError(
        "Reviews can only be edited within 7 days of posting."
      );
    }

    await tx.review.update({
      where: { id: review.id },
      data: {
        rating,
        comment: cleanComment,
      },
    });

    await recomputeProviderRating(tx, review.providerProfileId);

    return { reviewId: review.id };
  });
}

export async function replyToReview(
  providerUserId: string,
  reviewId: string,
  reply: string
): Promise<void> {
  const cleanReply = reply.trim();

  const review = await prisma.review.findUnique({
    where: { id: reviewId },
    select: {
      id: true,
      providerReply: true,
      providerProfile: { select: { userId: true } },
    },
  });

  if (!review) {
    throw new ReviewRuleError("Review not found.");
  }

  if (review.providerProfile.userId !== providerUserId) {
    throw new ReviewRuleError(
      "You can only reply to reviews on your own profile."
    );
  }

  if (review.providerReply !== null) {
    throw new ReviewRuleError("You have already replied to this review.");
  }

  await prisma.review.update({
    where: { id: review.id },
    data: {
      providerReply: cleanReply,
      repliedAt: new Date(),
    },
  });
}

export interface PublicReviewItem {
  id: string;
  rating: number;
  comment: string | null;
  providerReply: string | null;
  repliedAt: Date | null;
  createdAt: Date;
  hirerName: string | null;
  hirerImage: string | null;
}

export interface ProviderReviewsResult {
  items: PublicReviewItem[];
  totalCount: number;
  page: number;
  totalPages: number;
  breakdown: Record<1 | 2 | 3 | 4 | 5, number>;
}

export async function getProviderReviews(
  providerProfileId: string,
  rawPage = 1
): Promise<ProviderReviewsResult> {
  const page = Math.max(1, Math.floor(rawPage) || 1);

  const [totalCount, grouped] = await Promise.all([
    prisma.review.count({
      where: { providerProfileId, isHidden: false },
    }),
    prisma.review.groupBy({
      by: ["rating"],
      where: { providerProfileId, isHidden: false },
      _count: { rating: true },
    }),
  ]);

  const breakdown: Record<1 | 2 | 3 | 4 | 5, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };
  for (const row of grouped) {
    if (row.rating >= 1 && row.rating <= 5) {
      breakdown[row.rating as 1 | 2 | 3 | 4 | 5] = row._count.rating;
    }
  }

  const totalPages = Math.max(1, Math.ceil(totalCount / REVIEWS_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const rows = await prisma.review.findMany({
    where: { providerProfileId, isHidden: false },
    orderBy: { createdAt: "desc" },
    skip: (safePage - 1) * REVIEWS_PAGE_SIZE,
    take: REVIEWS_PAGE_SIZE,
    select: {
      id: true,
      rating: true,
      comment: true,
      providerReply: true,
      repliedAt: true,
      createdAt: true,
      hirer: {
        select: { name: true, image: true },
      },
    },
  });

  return {
    items: rows.map((r) => ({
      id: r.id,
      rating: r.rating,
      comment: r.comment,
      providerReply: r.providerReply,
      repliedAt: r.repliedAt,
      createdAt: r.createdAt,
      hirerName: r.hirer.name,
      hirerImage: r.hirer.image,
    })),
    totalCount,
    page: safePage,
    totalPages,
    breakdown,
  };
}

export async function getReviewsForProviderDashboard(
  providerUserId: string
): Promise<{
  ratingAvg: number;
  ratingCount: number;
  items: PublicReviewItem[];
}> {
  const profile = await prisma.providerProfile.findUnique({
    where: { userId: providerUserId },
    select: {
      id: true,
      ratingAvg: true,
      ratingCount: true,
    },
  });

  if (!profile) {
    return { ratingAvg: 0, ratingCount: 0, items: [] };
  }

  const rows = await prisma.review.findMany({
    where: { providerProfileId: profile.id, isHidden: false },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      rating: true,
      comment: true,
      providerReply: true,
      repliedAt: true,
      createdAt: true,
      hirer: {
        select: { name: true, image: true },
      },
    },
  });

  return {
    ratingAvg: profile.ratingAvg,
    ratingCount: profile.ratingCount,
    items: rows.map((r) => ({
      id: r.id,
      rating: r.rating,
      comment: r.comment,
      providerReply: r.providerReply,
      repliedAt: r.repliedAt,
      createdAt: r.createdAt,
      hirerName: r.hirer.name,
      hirerImage: r.hirer.image,
    })),
  };
}

export function isReviewEditable(createdAt: Date): boolean {
  return Date.now() - new Date(createdAt).getTime() <= SEVEN_DAYS_MS;
}
