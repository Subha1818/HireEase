"use server";

import { signIn, signOut } from "@/auth";

export async function signInWithGoogle(callbackUrl?: string) {
  const safeRedirect =
    callbackUrl && callbackUrl.startsWith("/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/dashboard";
  await signIn("google", { redirectTo: safeRedirect });
}

export async function signOutUser() {
  await signOut({ redirectTo: "/" });
}
