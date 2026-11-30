import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getBookingsForUser } from "@/lib/bookings";
import { prisma } from "@/lib/prisma";
import { BookingsTabs } from "@/components/bookings/bookings-tabs";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { Card } from "@/components/ui/card";

async function BookingsContent() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, role: true, onboardingComplete: true },
  });

  if (!user || !user.onboardingComplete) {
    redirect("/onboarding");
  }

  if (user.role !== "HIRER" && user.role !== "PROVIDER") {
    redirect("/dashboard");
  }

  const bookings = await getBookingsForUser(user.id);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-ink">
          {user.role === "PROVIDER" ? "Hire requests & bookings" : "My bookings"}
        </h1>
        <p className="mt-1 text-sm font-medium text-ink-muted">
          {user.role === "PROVIDER"
            ? "Review incoming requests, accept schedules, and track active bookings."
            : "Track your sent hire requests, accepted schedules, and past bookings."}
        </p>
      </div>

      <BookingsTabs bookings={bookings} viewerRole={user.role} />
    </div>
  );
}

export default function BookingsPage() {
  return (
    <div className="min-h-screen bg-paper">
      <DashboardHeader />
      <main>
        <Suspense
          fallback={
            <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
              <Card className="p-8 text-sm font-medium text-ink-muted">
                Loading bookings...
              </Card>
            </div>
          }
        >
          <BookingsContent />
        </Suspense>
      </main>
    </div>
  );
}
