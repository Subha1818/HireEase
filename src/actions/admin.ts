"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { recomputeProviderRating } from "@/lib/reviews";

export type AdminActionResult =
  | { success: true }
  | { success: false; error: string };

async function requireAdminUser() {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false as const, error: "You must be signed in." };
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, role: true },
  });

  if (!user || user.role !== "ADMIN") {
    return { ok: false as const, error: "Admin access required." };
  }

  return { ok: true as const, adminId: user.id };
}

export async function approveProviderAction(
  providerProfileId: string
): Promise<AdminActionResult> {
  const admin = await requireAdminUser();
  if (!admin.ok) {
    return { success: false, error: admin.error };
  }

  const existing = await prisma.providerProfile.findUnique({
    where: { id: providerProfileId },
    select: { id: true },
  });

  if (!existing) {
    return { success: false, error: "Provider profile not found." };
  }

  await prisma.providerProfile.update({
    where: { id: providerProfileId },
    data: {
      verificationStatus: "VERIFIED",
      verifiedAt: new Date(),
      verifiedById: admin.adminId,
      rejectionReason: null,
    },
  });

  revalidatePath("/admin/overview");
  revalidatePath("/admin/providers");
  revalidatePath(`/admin/providers/${providerProfileId}`);
  revalidatePath("/providers");
  revalidatePath(`/providers/${providerProfileId}`);

  return { success: true };
}

const rejectSchema = z.object({
  providerProfileId: z.string().min(1),
  reason: z
    .string()
    .trim()
    .min(5, "Please provide a clear reason (at least 5 characters).")
    .max(300, "Reason must be 300 characters or fewer."),
});

export async function rejectProviderAction(
  providerProfileId: string,
  reason: string
): Promise<AdminActionResult> {
  const admin = await requireAdminUser();
  if (!admin.ok) {
    return { success: false, error: admin.error };
  }

  const parsed = rejectSchema.safeParse({ providerProfileId, reason });
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid rejection reason.",
    };
  }

  const existing = await prisma.providerProfile.findUnique({
    where: { id: providerProfileId },
    select: { id: true },
  });

  if (!existing) {
    return { success: false, error: "Provider profile not found." };
  }

  await prisma.providerProfile.update({
    where: { id: providerProfileId },
    data: {
      verificationStatus: "REJECTED",
      rejectionReason: parsed.data.reason,
      verifiedAt: null,
      verifiedById: null,
    },
  });

  revalidatePath("/admin/overview");
  revalidatePath("/admin/providers");
  revalidatePath(`/admin/providers/${providerProfileId}`);
  revalidatePath("/providers");
  revalidatePath(`/providers/${providerProfileId}`);

  return { success: true };
}

export async function toggleReviewVisibilityAction(
  reviewId: string,
  isHidden: boolean
): Promise<AdminActionResult> {
  const admin = await requireAdminUser();
  if (!admin.ok) {
    return { success: false, error: admin.error };
  }

  const existing = await prisma.review.findUnique({
    where: { id: reviewId },
    select: { id: true, providerProfileId: true },
  });

  if (!existing) {
    return { success: false, error: "Review not found." };
  }

  await prisma.$transaction(async (tx) => {
    await tx.review.update({
      where: { id: reviewId },
      data: { isHidden },
    });

    await recomputeProviderRating(tx, existing.providerProfileId);
  });

  revalidatePath("/admin/reviews");
  revalidatePath("/admin/overview");
  revalidatePath("/providers");
  revalidatePath(`/providers/${existing.providerProfileId}`);

  return { success: true };
}
