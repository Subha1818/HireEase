"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import {
  BookingRuleError,
  createBookingRequest,
  transitionBookingStatus,
} from "@/lib/bookings";
import {
  bookingRequestSchema,
  bookingTransitionSchema,
  type BookingRequestInput,
  type BookingTransitionInput,
} from "@/lib/validations/booking";

export type CreateBookingResult =
  | { success: true; bookingId: string }
  | {
      success: false;
      error: string;
      fieldErrors?: Record<string, string>;
    };

export type TransitionBookingResult =
  | { success: true }
  | { success: false; error: string };

export async function createBookingAction(
  providerProfileId: string,
  input: BookingRequestInput
): Promise<CreateBookingResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "You must be signed in." };
  }

  const parsed = bookingRequestSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Please check your booking details.",
      fieldErrors,
    };
  }

  try {
    const { bookingId } = await createBookingRequest(
      session.user.id,
      providerProfileId,
      parsed.data
    );

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/bookings");
    revalidatePath(`/providers/${providerProfileId}`);

    return { success: true, bookingId };
  } catch (err) {
    if (err instanceof BookingRuleError) {
      return {
        success: false,
        error: err.message,
        fieldErrors: err.fieldErrors,
      };
    }
    return {
      success: false,
      error: "Could not send hire request. Please try again.",
    };
  }
}

export async function transitionBookingAction(
  input: BookingTransitionInput
): Promise<TransitionBookingResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "You must be signed in." };
  }

  const parsed = bookingTransitionSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid booking action.",
    };
  }

  try {
    await transitionBookingStatus(
      parsed.data.bookingId,
      session.user.id,
      parsed.data.toStatus,
      parsed.data.note
    );

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/bookings");
    revalidatePath(`/dashboard/bookings/${parsed.data.bookingId}`);

    return { success: true };
  } catch (err) {
    if (err instanceof BookingRuleError) {
      return { success: false, error: err.message };
    }
    return {
      success: false,
      error: "Could not update booking. Please try again.",
    };
  }
}
