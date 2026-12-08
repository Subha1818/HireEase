import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { OnboardingForm } from "@/components/auth/onboarding-form";
import { Logo } from "@/components/layout/logo";
import { BackButton } from "@/components/ui/back-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";

async function OnboardingContent() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  if (session.user.role === "ADMIN") {
    redirect("/admin/overview");
  }
  if (session.user.onboardingComplete) {
    redirect("/dashboard");
  }

  const dbUser = session.user.id
    ? await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { passwordHash: true },
      })
    : null;

  return (
    <Card>
      <CardHeader className="space-y-1.5 pt-6">
        <p className="text-xs font-medium text-text-secondary">
          Step 1 of 1 · Account setup
        </p>
        <h1 className="text-2xl leading-8 font-semibold tracking-[-0.02em] text-ink">
          Set up your profile
        </h1>
        <CardDescription className="text-sm text-text-secondary">
          Choose how you want to use HireEase and add your contact details.
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-8">
        <OnboardingForm showPasswordField={!dbUser?.passwordHash} />
      </CardContent>
    </Card>
  );
}

export default function OnboardingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-12">
      <div className="w-full max-w-2xl space-y-6">
        <div className="flex justify-center">
          <Logo />
        </div>

        <Suspense
          fallback={
            <Card className="p-8 text-center text-sm font-medium text-muted-foreground">
              Loading your account...
            </Card>
          }
        >
          <OnboardingContent />
        </Suspense>

        <div className="flex justify-center">
          <BackButton fallbackHref="/" label="Back to home" variant="ghost" />
        </div>
      </div>
    </main>
  );
}
