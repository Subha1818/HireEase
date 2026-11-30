import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

async function DashboardRedirect(): Promise<React.ReactNode> {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, onboardingComplete: true },
  });

  if (!user || !user.role) {
    redirect("/onboarding");
  }

  if (user.role === "ADMIN") {
    redirect("/admin/overview");
  }

  if (!user.onboardingComplete) {
    redirect("/onboarding");
  }

  if (user.role === "PROVIDER") {
    redirect("/dashboard/bookings");
  }

  redirect("/dashboard/overview");
}

export default function DashboardIndexPage() {
  return (
    <Suspense fallback={null}>
      <DashboardRedirect />
    </Suspense>
  );
}
