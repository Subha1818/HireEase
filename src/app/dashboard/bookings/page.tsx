import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getBookingsForUser } from "@/lib/bookings";
import { prisma } from "@/lib/prisma";
import { BookingsTabs } from "@/components/bookings/bookings-tabs";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";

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
  const isProvider = user.role === "PROVIDER";

  return (
    <div className="space-y-6">
      <PageHeader
        title={isProvider ? "Hire requests & bookings" : "My bookings"}
        description={
          isProvider
            ? "Review incoming requests, accept schedules, and track active bookings."
            : "Track your sent hire requests, accepted schedules, and past bookings."
        }
        badge={
          <Badge variant={isProvider ? "tan" : "lime"}>
            {isProvider ? "Provider portal" : "Hirer portal"}
          </Badge>
        }
      />

      <BookingsTabs bookings={bookings} viewerRole={user.role} />
    </div>
  );
}

export default function BookingsPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="hx-skeleton h-16 w-72 rounded-2xl" />
          <div className="hx-skeleton h-11 w-96 rounded-full" />
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="hx-skeleton h-40 rounded-[20px]" />
            ))}
          </div>
        </div>
      }
    >
      <BookingsContent />
    </Suspense>
  );
}
