"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { auth, unstable_update } from "@/auth";
import { hashPassword } from "@/lib/password";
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
  password: z
    .string()
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined))
    .refine(
      (v) => v === undefined || (v.length >= 8 && v.length <= 72),
      "Password must be between 8 and 72 characters."
    ),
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
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return { error: firstIssue?.message ?? "Please check your details." };
  }

  const { role, phone, city, password } = parsed.data;
  const passwordHash = password ? await hashPassword(password) : undefined;

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      role,
      phone,
      city,
      onboardingComplete: true,
      ...(passwordHash ? { passwordHash } : {}),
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
