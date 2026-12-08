import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/auth.config";

const { auth } = NextAuth(authConfig);

export const proxy = auth((req) => {
  const { pathname } = req.nextUrl;
  const session = req.auth;
  const isLoggedIn = Boolean(session?.user);
  const role = session?.user?.role ?? null;
  const onboardingComplete = Boolean(session?.user?.onboardingComplete);

  const isAuthRoute = pathname.startsWith("/api/auth");
  if (isAuthRoute) {
    return NextResponse.next();
  }

  const isAuthPage = pathname === "/login" || pathname === "/signup";
  const isOnboardingPage = pathname === "/onboarding";
  const isDashboardPage = pathname.startsWith("/dashboard");
  const isAdminPage = pathname.startsWith("/admin");

  // Unauthenticated users hitting /dashboard, /onboarding, or /admin -> /login
  if (!isLoggedIn && (isDashboardPage || isOnboardingPage || isAdminPage)) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Non-admin users hitting /admin -> /dashboard
  if (isLoggedIn && isAdminPage && role !== "ADMIN") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Logged-in users visiting /login or /signup -> /admin/overview, /dashboard, or /onboarding
  if (isLoggedIn && isAuthPage) {
    if (role === "ADMIN") {
      return NextResponse.redirect(new URL("/admin/overview", req.url));
    }
    const target = onboardingComplete ? "/dashboard" : "/onboarding";
    return NextResponse.redirect(new URL(target, req.url));
  }

  // ADMIN users bypass onboarding
  if (isLoggedIn && role === "ADMIN" && isOnboardingPage) {
    return NextResponse.redirect(new URL("/admin/overview", req.url));
  }

  // Logged-in non-admin users with onboardingComplete = false -> /onboarding
  if (isLoggedIn && role !== "ADMIN" && !onboardingComplete && !isOnboardingPage) {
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
