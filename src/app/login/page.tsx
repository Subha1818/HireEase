import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { signInWithGoogle } from "@/actions/auth";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { Logo } from "@/components/layout/logo";
import { Card, CardContent } from "@/components/ui/card";

interface LoginPageProps {
  searchParams: Promise<{ callbackUrl?: string }>;
}

async function LoginCardAction({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  const boundAction = signInWithGoogle.bind(null, callbackUrl);
  return <GoogleSignInButton action={boundAction} />;
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <Logo />
        </div>

        <Card>
          <CardContent className="space-y-6 p-7 sm:p-8">
            <div className="space-y-1.5 text-center">
              <h1 className="text-2xl leading-8 font-semibold tracking-[-0.02em] text-ink">
                Sign in
              </h1>
              <p className="text-sm text-text-secondary">
                Hire trusted drivers and maids, or list your services in minutes.
              </p>
            </div>

            <Suspense
              fallback={
                <GoogleSignInButton
                  action={signInWithGoogle.bind(null, undefined)}
                />
              }
            >
              <LoginCardAction searchParams={searchParams} />
            </Suspense>

            <p className="text-center text-xs font-medium text-text-secondary">
              New here? Signing in creates your account.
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
