import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { signInWithGoogle } from "@/actions/auth";
import { AuthBackgroundSvgs } from "@/components/auth/auth-background-svgs";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { Logo } from "@/components/layout/logo";
import { Card, CardContent } from "@/components/ui/card";

export default function SignUpPage() {
  const boundGoogleAction = signInWithGoogle.bind(null, undefined);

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
                Create account
              </h1>
              <p className="text-sm text-text-secondary">
                Register to hire verified drivers &amp; maids, or list your
                services.
              </p>
            </div>

            <SignUpForm />

            <div className="relative flex items-center py-1">
              <div className="flex-1 border-t border-border" />
              <span className="px-3 text-xs font-medium text-text-secondary">
                or
              </span>
              <div className="flex-1 border-t border-border" />
            </div>

            <GoogleSignInButton action={boundGoogleAction} />

            <p className="text-center text-xs text-text-secondary">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-ink underline-offset-4 hover:underline"
              >
                Sign in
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
