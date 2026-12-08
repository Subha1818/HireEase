import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { signInWithGoogle } from "@/actions/auth";
import {
  AuthBrandPanel,
  AuthMobileHeader,
} from "@/components/auth/auth-illustrations";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { SignInForm } from "@/components/auth/sign-in-form";
import { Card, CardContent } from "@/components/ui/card";

interface LoginPageProps {
  searchParams: Promise<{ callbackUrl?: string }>;
}

async function LoginCardBody({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  const boundGoogleAction = signInWithGoogle.bind(null, callbackUrl);

  return (
    <>
      <SignInForm callbackUrl={callbackUrl} />

      <div className="relative flex items-center py-1">
        <div className="flex-1 border-t border-[var(--dash-border)]" />
        <span className="px-3 text-xs font-medium text-[var(--dash-muted)]">
          or
        </span>
        <div className="flex-1 border-t border-[var(--dash-border)]" />
      </div>

      <GoogleSignInButton action={boundGoogleAction} />
    </>
  );
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <main className="hx-dashboard min-h-screen bg-[var(--dash-bg)] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:flex">
          <AuthBrandPanel />
        </div>

        <div className="flex flex-col items-center justify-center lg:col-span-7">
          <div className="w-full max-w-md space-y-5">
            <AuthMobileHeader />

            <Card className="rounded-[24px] border-[var(--dash-border)] bg-[var(--dash-surface)]">
              <CardContent className="space-y-5 p-7 sm:p-9">
                <div className="space-y-1">
                  <h1 className="font-display text-2xl leading-tight font-extrabold tracking-[-0.03em] text-[var(--dash-ink)] sm:text-[28px]">
                    Welcome back
                  </h1>
                  <p className="text-sm text-[var(--dash-muted)]">
                    Sign in with your email and password or continue with Google.
                  </p>
                </div>

                <Suspense
                  fallback={
                    <div className="space-y-4">
                      <div className="hx-skeleton h-[52px] rounded-2xl" />
                      <div className="hx-skeleton h-[52px] rounded-2xl" />
                      <div className="hx-skeleton h-[52px] rounded-full" />
                    </div>
                  }
                >
                  <LoginCardBody searchParams={searchParams} />
                </Suspense>

                <p className="text-center text-xs text-[var(--dash-muted)]">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/signup"
                    className="font-semibold text-[var(--dash-ink)] underline-offset-4 hover:underline"
                  >
                    Sign up
                  </Link>
                </p>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <Link
                href="/"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[var(--dash-muted)] transition-colors hover:bg-[var(--dash-surface)] hover:text-[var(--dash-ink)]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                <span>Back to home</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
