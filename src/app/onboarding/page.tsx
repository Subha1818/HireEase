import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { OnboardingForm } from "@/components/auth/onboarding-form";
import { Logo } from "@/components/layout/logo";
import { BackButton } from "@/components/ui/back-button";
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
  if (session.user.role === "ADMIN") {
    redirect("/admin/overview");
  }
  if (session.user.onboardingComplete) {
    redirect("/dashboard");
  }

  return (
    <Card className="overflow-hidden">
      <div className="border-b border-border bg-lime px-6 py-3">
        <p className="text-xs font-bold text-ink">Step 1 of 1 · Account setup</p>
      </div>

      <CardHeader className="space-y-2 pt-6">
        <CardTitle className="font-semibold text-3xl font-extrabold">
          Set up your profile
        </CardTitle>
        <CardDescription className="text-base font-medium text-muted-foreground">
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
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 py-12">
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
