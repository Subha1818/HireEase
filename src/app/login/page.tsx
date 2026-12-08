import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { signInWithGoogle } from "@/actions/auth";
import { AuthBackgroundSvgs } from "@/components/auth/auth-background-svgs";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { SignInForm } from "@/components/auth/sign-in-form";
import { Logo } from "@/components/layout/logo";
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
        <div className="flex-1 border-t border-border" />
        <span className="px-3 text-xs font-medium text-text-secondary">or</span>
        <div className="flex-1 border-t border-border" />
      </div>

      <GoogleSignInButton action={boundGoogleAction} />
    </>
  );
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-12">
      <AuthBackgroundSvgs />

      <div className="relative z-10 w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <Logo />
        </div>

        <Card>
          <CardContent className="space-y-5 p-7 sm:p-8">
            <div className="space-y-1 text-center">
              <h1 className="text-2xl leading-8 font-semibold tracking-[-0.02em] text-ink">
                Sign in
              </h1>
              <p className="text-sm text-text-secondary">
                Welcome back. Enter your email and password or use Google.
              </p>
            </div>

            <Suspense
              fallback={
                <div className="space-y-4">
                  <div className="hx-skeleton h-10 rounded-[10px]" />
                  <div className="hx-skeleton h-10 rounded-[10px]" />
                  <div className="hx-skeleton h-11 rounded-[10px]" />
                </div>
              }
            >
              <LoginCardBody searchParams={searchParams} />
            </Suspense>

            <p className="text-center text-xs text-text-secondary">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-ink underline-offset-4 hover:underline"
              >
                Sign up
              </Link>
            </p>
          </CardContent>
        </Card>

        <div className="flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>Back to home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
