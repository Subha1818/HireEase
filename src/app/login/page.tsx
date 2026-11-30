import { Suspense } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { signInWithGoogle } from "@/actions/auth";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { Logo } from "@/components/layout/logo";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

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
    <main className="flex min-h-screen flex-col items-center justify-center bg-paper px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <Logo />
        </div>

        <Card className="overflow-hidden">
          <div className="border-b-2 border-ink bg-sky px-6 py-4">
            <span className="inline-block -rotate-1 rounded-[6px] border-2 border-ink bg-taxi px-2.5 py-0.5 text-xs font-bold text-ink shadow-poster-sm">
              Quick sign-in
            </span>
          </div>

          <CardHeader className="space-y-2 pb-4 pt-6 text-center">
            <CardTitle className="font-heading text-3xl font-extrabold">
              Sign in to HireEase
            </CardTitle>
            <CardDescription className="text-base font-medium text-ink-muted">
              Hire trusted drivers and maids, or list your services in minutes.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5 pb-8">
            <Suspense
              fallback={
                <GoogleSignInButton
                  action={signInWithGoogle.bind(null, undefined)}
                />
              }
            >
              <LoginCardAction searchParams={searchParams} />
            </Suspense>

            <div className="flex items-start gap-3 rounded-[10px] border-2 border-ink bg-paper px-4 py-3 text-sm font-medium text-ink">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-tram"
                strokeWidth={2}
              />
              <p className="leading-relaxed">
                New here? Signing in with Google creates your account
                automatically.
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-sm font-semibold text-ink">
          <Link href="/" className="underline underline-offset-4 hover:text-tomato">
            Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
