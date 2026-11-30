import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { OnboardingForm } from "@/components/auth/onboarding-form";
import { Logo } from "@/components/layout/logo";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

async function OnboardingContent() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  if (session.user.onboardingComplete) {
    redirect("/dashboard");
  }

  return (
    <Card className="overflow-hidden">
      <div className="grid h-1.5 w-full grid-cols-3">
        <div className="bg-primary" />
        <div className="bg-secondary" />
        <div className="bg-teal" />
      </div>

      <CardHeader className="space-y-2 pt-8">
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Set up your profile
        </CardTitle>
        <CardDescription className="text-base">
          Choose how you want to use HireEase and add your contact details.
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-8">
        <OnboardingForm />
      </CardContent>
    </Card>
  );
}

export default function OnboardingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-2xl space-y-6">
        <div className="flex justify-center">
          <Logo />
        </div>

        <Suspense
          fallback={
            <Card className="p-8 text-center text-sm text-foreground-muted">
              Loading your account...
            </Card>
          }
        >
          <OnboardingContent />
        </Suspense>
      </div>
    </main>
  );
}
