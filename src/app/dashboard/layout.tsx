import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card } from "@/components/ui/card";

async function AuthenticatedDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      image: true,
      role: true,
      onboardingComplete: true,
    },
  });

  if (!user || !user.onboardingComplete || !user.role) {
    redirect("/onboarding");
  }

  return (
    <DashboardShell
      user={{
        id: user.id,
        name: user.name,
        image: user.image,
        role: user.role,
      }}
    >
      {children}
    </DashboardShell>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface p-6">
          <Card className="mx-auto max-w-4xl p-8 text-sm font-medium text-muted-foreground">
            Loading workspace...
          </Card>
        </div>
      }
    >
      <AuthenticatedDashboardLayout>{children}</AuthenticatedDashboardLayout>
    </Suspense>
  );
}
