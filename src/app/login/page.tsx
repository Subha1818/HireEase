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

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <Logo />
        </div>

        <Card className="overflow-hidden">
          <div className="grid h-1.5 w-full grid-cols-4">
            <div className="bg-primary" />
            <div className="bg-secondary" />
            <div className="bg-teal" />
            <div className="bg-yellow" />
          </div>

          <CardHeader className="space-y-2 pb-4 pt-8 text-center">
            <CardTitle className="text-2xl font-semibold tracking-tight">
              Sign in to HireEase
            </CardTitle>
            <CardDescription className="text-base">
              Trusted drivers and maids for your home, one Google sign-in away.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6 pb-8">
            <GoogleSignInButton action={signInWithGoogle} />

            <div className="flex items-start gap-3 rounded-xl bg-teal-soft px-4 py-3 text-sm text-[#0D7C70]">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0"
                strokeWidth={1.5}
              />
              <p className="leading-relaxed">
                New to HireEase? Signing in with Google creates your account
                automatically.
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-foreground-muted">
          <Link href="/" className="hover:text-foreground transition-colors">
            Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
