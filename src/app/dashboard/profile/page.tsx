import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { ProfileView } from "@/components/provider/profile-view";
import { Card } from "@/components/ui/card";

async function ProviderProfileContent() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      image: true,
      city: true,
      role: true,
      onboardingComplete: true,
      providerProfile: true,
    },
  });

  if (!user || !user.onboardingComplete) {
    redirect("/onboarding");
  }

  if (user.role !== "PROVIDER") {
    redirect("/dashboard");
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          <span>Back to dashboard</span>
        </Link>
      </div>

      <ProfileView
        profile={user.providerProfile}
        userName={user.name}
        userImage={user.image}
        userCity={user.city}
      />
    </div>
  );
}

export default function ProviderProfilePage() {
  return (
    <div className="min-h-screen bg-paper">
      <DashboardHeader />

      <main>
        <Suspense
          fallback={
            <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
              <Card className="p-8 text-sm font-medium text-ink-muted">
                Loading your profile...
              </Card>
            </div>
          }
        >
          <ProviderProfileContent />
        </Suspense>
      </main>
    </div>
  );
}
