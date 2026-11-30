"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import {
  ReviewRuleError,
  createReview,
  replyToReview,
  updateReview,
} from "@/lib/reviews";
import {
  reviewCreateSchema,
  reviewReplySchema,
  reviewUpdateSchema,
  type ReviewCreateInput,
  type ReviewReplyInput,
  type ReviewUpdateInput,
} from "@/lib/validations/review";

export type ReviewActionResult =
  | { success: true }
  | { success: false; error: string };

export async function createReviewAction(
  input: ReviewCreateInput
): Promise<ReviewActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "You must be signed in." };
  }

  const parsed = reviewCreateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Please check your review.",
    };
  }

  try {
    await createReview(
      session.user.id,
      parsed.data.bookingId,
      parsed.data.rating,
      parsed.data.comment
    );

    revalidatePath(`/dashboard/bookings/${parsed.data.bookingId}`);
    revalidatePath("/dashboard/bookings");
    revalidatePath("/providers");

    return { success: true };
  } catch (err) {
    if (err instanceof ReviewRuleError) {
      return { success: false, error: err.message };
    }
    return { success: false, error: "Could not submit review." };
  }
}

export async function updateReviewAction(
  input: ReviewUpdateInput
): Promise<ReviewActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "You must be signed in." };
  }

  const parsed = reviewUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Please check your review.",
    };
  }

  try {
    await updateReview(
      session.user.id,
      parsed.data.reviewId,
      parsed.data.rating,
      parsed.data.comment
    );

    revalidatePath("/dashboard/bookings");
    revalidatePath("/providers");

    return { success: true };
  } catch (err) {
    if (err instanceof ReviewRuleError) {
      return { success: false, error: err.message };
    }
    return { success: false, error: "Could not update review." };
  }
}

export async function replyToReviewAction(
  input: ReviewReplyInput
): Promise<ReviewActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "You must be signed in." };
  }

  const parsed = reviewReplySchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Please enter a valid reply.",
    };
  }

  try {
    await replyToReview(
      session.user.id,
      parsed.data.reviewId,
      parsed.data.reply
    );

    revalidatePath("/dashboard/reviews");
    revalidatePath("/providers");

    return { success: true };
  } catch (err) {
    if (err instanceof ReviewRuleError) {
      return { success: false, error: err.message };
    }
    return { success: false, error: "Could not post reply." };
  }
}
