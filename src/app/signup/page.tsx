import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { signInWithGoogle } from "@/actions/auth";
import {
  AuthBrandPanel,
  AuthMobileHeader,
} from "@/components/auth/auth-illustrations";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { Card, CardContent } from "@/components/ui/card";

export default function SignUpPage() {
  const boundGoogleAction = signInWithGoogle.bind(null, undefined);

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
                    Create your account
                  </h1>
                  <p className="text-sm text-[var(--dash-muted)]">
                    Join HireEase to find verified help or offer your services.
                  </p>
                </div>

                <SignUpForm />

                <div className="relative flex items-center py-1">
                  <div className="flex-1 border-t border-[var(--dash-border)]" />
                  <span className="px-3 text-xs font-medium text-[var(--dash-muted)]">
                    or
                  </span>
                  <div className="flex-1 border-t border-[var(--dash-border)]" />
                </div>

                <GoogleSignInButton action={boundGoogleAction} />

                <p className="text-center text-xs text-[var(--dash-muted)]">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-[var(--dash-ink)] underline-offset-4 hover:underline"
                  >
                    Sign in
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
