"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const hirerProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name (at least 2 characters).")
    .max(80, "Name is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(20, "Phone number is too long."),
  city: z
    .string()
    .trim()
    .min(2, "Enter your city.")
    .max(80, "City name is too long."),
  defaultAddress: z
    .string()
    .trim()
    .max(250, "Address must be 250 characters or fewer.")
    .optional(),
});

export type HirerProfileInput = z.infer<typeof hirerProfileSchema>;

export type HirerProfileResult =
  | { success: true }
  | { success: false; error: string };

export async function updateHirerProfile(
  input: HirerProfileInput
): Promise<HirerProfileResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "You must be signed in." };
  }

  const parsed = hirerProfileSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Please check your details.",
    };
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, role: true },
  });

  if (!user || user.role !== "HIRER") {
    return {
      success: false,
      error: "Only hirer accounts can update this profile.",
    };
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      city: parsed.data.city,
      defaultAddress: parsed.data.defaultAddress || null,
    },
  });

  revalidatePath("/dashboard/overview");
  revalidatePath("/dashboard/profile");

  return { success: true };
}
