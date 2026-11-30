"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { auth, unstable_update } from "@/auth";
import { prisma } from "@/lib/prisma";

const onboardingSchema = z.object({
  role: z.enum(["HIRER", "PROVIDER"], {
    message: "Please choose whether you want to hire or work.",
  }),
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
});

export type OnboardingState = {
  error?: string;
};

export async function completeOnboarding(
  _prevState: OnboardingState,
  formData: FormData
): Promise<OnboardingState> {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const parsed = onboardingSchema.safeParse({
    role: formData.get("role"),
    phone: formData.get("phone"),
    city: formData.get("city"),
  });

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return { error: firstIssue?.message ?? "Please check your details." };
  }

  const { role, phone, city } = parsed.data;

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      role,
      phone,
      city,
      onboardingComplete: true,
    },
  });

  await unstable_update({
    user: {
      role,
      onboardingComplete: true,
    },
  });

  redirect("/dashboard");
}
