"use server";

import { AuthError } from "next-auth";
import { auth, signIn, signOut } from "@/auth";
import { hashPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";
import {
  setPasswordSchema,
  signInSchema,
  signUpSchema,
} from "@/lib/validations/auth";

export type AuthActionState = {
  error?: string;
  success?: string;
};

function getSafeRedirect(callbackUrl?: string | null, fallback = "/dashboard") {
  if (
    callbackUrl &&
    callbackUrl.startsWith("/") &&
    !callbackUrl.startsWith("//")
  ) {
    return callbackUrl;
  }
  return fallback;
}

export async function signInWithGoogle(callbackUrl?: string) {
  await signIn("google", {
    redirectTo: getSafeRedirect(callbackUrl),
  });
}

export async function signInWithEmail(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return { error: first?.message ?? "Please check your email and password." };
  }

  const { email, password } = parsed.data;
  const callbackUrl = formData.get("callbackUrl");
  const redirectTo = getSafeRedirect(
    typeof callbackUrl === "string" ? callbackUrl : undefined
  );

  const existing = await prisma.user.findUnique({
    where: { email },
    select: { id: true, passwordHash: true },
  });

  if (existing && !existing.passwordHash) {
    return {
      error:
        "This account uses Google sign-in. Continue with Google below, then set a password in your profile.",
    };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo,
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return { error: "Invalid email or password." };
    }
    throw err;
  }

  return {};
}

export async function signUpWithEmail(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = signUpSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return { error: first?.message ?? "Please check your details." };
  }

  const { name, email, password } = parsed.data;
  const rawRole = formData.get("role");
  const intendedRole =
    rawRole === "HIRER" || rawRole === "PROVIDER" ? rawRole : undefined;

  const existing = await prisma.user.findUnique({
    where: { email },
    select: { id: true, passwordHash: true },
  });

  if (existing) {
    if (!existing.passwordHash) {
      return {
        error:
          "An account with this email already exists via Google. Sign in with Google, then set a password in your profile.",
      };
    }
    return {
      error: "An account with this email already exists. Please sign in instead.",
    };
  }

  const passwordHash = await hashPassword(password);

  await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      role: intendedRole,
      onboardingComplete: false,
    },
  });

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/onboarding",
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return { error: "Account created, please sign in." };
    }
    throw err;
  }

  return {};
}

export async function setAccountPassword(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be signed in." };
  }

  const parsed = setPasswordSchema.safeParse({
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return { error: first?.message ?? "Please check your password." };
  }

  const passwordHash = await hashPassword(parsed.data.password);

  await prisma.user.update({
    where: { id: session.user.id },
    data: { passwordHash },
  });

  return {
    success: "Password saved. You can now sign in with email and password.",
  };
}

export async function signOutUser() {
  await signOut({ redirectTo: "/" });
}
