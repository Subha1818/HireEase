import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/auth.config";

const { auth } = NextAuth(authConfig);

export const proxy = auth((req) => {
  const { pathname } = req.nextUrl;
  const session = req.auth;
  const isLoggedIn = Boolean(session?.user);
  const onboardingComplete = Boolean(session?.user?.onboardingComplete);

  const isAuthRoute = pathname.startsWith("/api/auth");
  if (isAuthRoute) {
    return NextResponse.next();
  }

  const isLoginPage = pathname === "/login";
  const isOnboardingPage = pathname === "/onboarding";
  const isDashboardPage = pathname.startsWith("/dashboard");

  // Unauthenticated users hitting /dashboard or /onboarding -> /login
  if (!isLoggedIn && (isDashboardPage || isOnboardingPage)) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Logged-in users visiting /login -> /dashboard (or /onboarding if incomplete)
  if (isLoggedIn && isLoginPage) {
    const target = onboardingComplete ? "/dashboard" : "/onboarding";
    return NextResponse.redirect(new URL(target, req.url));
  }

  // Logged-in users with onboardingComplete = false -> /onboarding
  if (isLoggedIn && !onboardingComplete && !isOnboardingPage) {
    return NextResponse.redirect(new URL("/onboarding", req.url));
  }

  // Logged-in users who already completed onboarding visiting /onboarding -> /dashboard
  if (isLoggedIn && onboardingComplete && isOnboardingPage) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
