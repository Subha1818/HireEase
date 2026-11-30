"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import {
  providerProfileSchema,
  type ProviderProfileInput,
} from "@/lib/validations/provider-profile";

export type ProviderActionResult =
  | { success: true }
  | { success: false; error: string };

type RequireProviderResult =
  | { ok: true; userId: string }
  | { ok: false; error: string };

async function requireProviderUser(): Promise<RequireProviderResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, error: "You must be signed in." };
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, role: true },
  });

  if (!user || user.role !== "PROVIDER") {
    return {
      ok: false,
      error: "Only provider accounts can manage a provider profile.",
    };
  }

  return { ok: true, userId: user.id };
}

function normalizeProfileData(data: ProviderProfileInput) {
  const isDriver = data.type === "DRIVER";

  return {
    type: data.type,
    headline: data.headline,
    bio: data.bio,
    experienceYears: data.experienceYears,
    rateAmount: data.rateAmount,
    rateUnit: data.rateUnit,
    city: data.city,
    locality: data.locality,
    languages: data.languages,
    availableDays: data.availableDays,
    availableFrom: data.availableFrom,
    availableTo: data.availableTo,
    isAvailable: data.isAvailable,
    licenseType: isDriver ? (data.licenseType ?? null) : null,
    vehicleTypes: isDriver ? data.vehicleTypes : [],
    transmission: isDriver ? data.transmission : [],
    services: isDriver ? [] : data.services,
    liveIn: isDriver ? null : Boolean(data.liveIn),
  };
}

export async function createProviderProfile(
  input: ProviderProfileInput
): Promise<ProviderActionResult> {
  const authResult = await requireProviderUser();
  if (!authResult.ok) {
    return { success: false, error: authResult.error };
  }

  const parsed = providerProfileSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Please check your profile details.",
    };
  }

  const existing = await prisma.providerProfile.findUnique({
    where: { userId: authResult.userId },
    select: { id: true },
  });

  if (existing) {
    return {
      success: false,
      error: "You already have a provider profile. Edit it instead.",
    };
  }

  const autoVerify = process.env.AUTO_VERIFY_PROVIDERS === "true";

  await prisma.providerProfile.create({
    data: {
      userId: authResult.userId,
      ...normalizeProfileData(parsed.data),
      verificationStatus: autoVerify ? "VERIFIED" : "PENDING",
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/overview");
  revalidatePath("/dashboard/profile");
  revalidatePath("/providers");

  return { success: true };
}

export async function toggleProviderAvailability(
  nextAvailable: boolean
): Promise<ProviderActionResult> {
  const authResult = await requireProviderUser();
  if (!authResult.ok) {
    return { success: false, error: authResult.error };
  }

  const existing = await prisma.providerProfile.findUnique({
    where: { userId: authResult.userId },
    select: { id: true },
  });

  if (!existing) {
    return { success: false, error: "Create your provider profile first." };
  }

  await prisma.providerProfile.update({
    where: { userId: authResult.userId },
    data: { isAvailable: Boolean(nextAvailable) },
  });

  revalidatePath("/dashboard/overview");
  revalidatePath("/dashboard/profile");
  revalidatePath("/providers");

  return { success: true };
}

export async function updateProviderProfile(
  input: ProviderProfileInput
): Promise<ProviderActionResult> {
  const authResult = await requireProviderUser();
  if (!authResult.ok) {
    return { success: false, error: authResult.error };
  }

  const parsed = providerProfileSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Please check your profile details.",
    };
  }

  const existing = await prisma.providerProfile.findUnique({
    where: { userId: authResult.userId },
    select: { id: true, verificationStatus: true },
  });

  if (!existing) {
    return {
      success: false,
      error: "Provider profile not found.",
    };
  }

  await prisma.providerProfile.update({
    where: { userId: authResult.userId },
    data: {
      ...normalizeProfileData(parsed.data),
      ...(existing.verificationStatus === "REJECTED"
        ? { verificationStatus: "PENDING", rejectionReason: null }
        : {}),
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/overview");
  revalidatePath("/dashboard/profile");
  revalidatePath("/providers");

  return { success: true };
}
