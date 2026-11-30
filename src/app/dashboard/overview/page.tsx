import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertCircle, ArrowRight, Search } from "lucide-react";
import { auth } from "@/auth";
import { getHirerOverview, getProviderOverview } from "@/lib/dashboard";
import { prisma } from "@/lib/prisma";
import { BookingCard } from "@/components/bookings/booking-card";
import { AvailabilityToggle } from "@/components/dashboard/availability-toggle";
import { VerificationStatusBanner } from "@/components/provider/verification-status-banner";
import { VerificationBadge } from "@/components/providers/verification-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent: "taxi" | "sky" | "tram";
}) {
  const bg =
    accent === "taxi"
      ? "bg-taxi text-ink"
      : accent === "sky"
      ? "bg-sky text-ink"
      : "bg-tram text-white";

  return (
    <div
      className={`rounded-[14px] border-2 border-ink p-5 shadow-poster ${bg}`}
    >
      <p className="text-xs font-bold uppercase tracking-wide opacity-85">
        {label}
      </p>
      <p className="mt-2 font-heading text-4xl font-extrabold">{value}</p>
    </div>
  );
}

async function OverviewContent() {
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

  if (user.role === "PROVIDER") {
    const data = await getProviderOverview(user.id);

    return (
      <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-3xl font-extrabold text-ink">
              Hello, {data.userName ?? "there"}
            </h2>
            <p className="mt-1 text-sm font-medium text-ink-muted">
              Here is a summary of your incoming requests and upcoming shifts.
            </p>
          </div>
          {data.verificationStatus && (
            <VerificationBadge status={data.verificationStatus} />
          )}
        </div>

        {!data.hasProfile ? (
          <div className="flex flex-col gap-4 rounded-[14px] border-2 border-ink bg-taxi p-6 shadow-poster sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border-2 border-ink bg-white text-ink">
                <AlertCircle className="h-5 w-5" strokeWidth={2} />
              </div>
              <div className="space-y-1">
                <h3 className="font-heading text-lg font-extrabold text-ink">
                  Complete your provider profile
                </h3>
                <p className="text-sm font-medium text-ink/85">
                  Add your service type, rates, and timings so families can find
                  and hire you.
                </p>
              </div>
            </div>

            <Link href="/dashboard/profile" className="shrink-0">
              <Button variant="secondary">
                <span>Create profile</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {data.verificationStatus && (
              <VerificationStatusBanner
                status={data.verificationStatus}
                rejectionReason={data.rejectionReason}
                showEditButton
              />
            )}
            <AvailabilityToggle initialAvailable={data.isAvailable} />
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Pending requests"
            value={data.stats.pending}
            accent="taxi"
          />
          <StatCard
            label="Active bookings"
            value={data.stats.active}
            accent="sky"
          />
          <StatCard
            label="Completed"
            value={data.stats.completed}
            accent="tram"
          />
          <div className="rounded-[14px] border-2 border-ink bg-white p-5 shadow-poster">
            <p className="text-xs font-bold uppercase tracking-wide text-ink-muted">
              Rating
            </p>
            <p className="mt-2 font-heading text-4xl font-extrabold text-ink">
              {data.ratingCount > 0 ? `${data.ratingAvg.toFixed(1)} ★` : "New"}
            </p>
            <p className="mt-1 text-xs font-bold text-ink-muted">
              {data.ratingCount}{" "}
              {data.ratingCount === 1 ? "review" : "reviews"}
            </p>
          </div>
        </div>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-xl font-extrabold text-ink">
              Upcoming bookings
            </h3>
            <Link
              href="/dashboard/bookings"
              className="text-sm font-bold text-ink underline underline-offset-4 hover:text-tomato"
            >
              View all bookings
            </Link>
          </div>

          {data.upcomingBookings.length === 0 ? (
            <Card className="p-6 text-sm font-medium text-ink-muted">
              No upcoming accepted bookings yet.
            </Card>
          ) : (
            <div className="space-y-4">
              {data.upcomingBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  const data = await getHirerOverview(user.id);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <h2 className="font-heading text-3xl font-extrabold text-ink">
          Hello, {data.userName ?? "there"}
        </h2>
        <p className="mt-1 text-sm font-medium text-ink-muted">
          Track your hire requests or find trusted drivers and maids nearby.
        </p>
      </div>

      <div className="flex flex-col gap-4 rounded-[14px] border-2 border-ink bg-sky p-6 shadow-poster sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border-2 border-ink bg-white text-ink">
            <Search className="h-5 w-5" strokeWidth={2} />
          </div>
          <div className="space-y-1">
            <h3 className="font-heading text-xl font-extrabold text-ink">
              Find a driver or maid
            </h3>
            <p className="text-sm font-medium text-ink/85">
              Browse verified profiles by city, expected rate, and timings.
            </p>
          </div>
        </div>

        <Link href="/providers" className="shrink-0">
          <Button>
            <span>Browse providers</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Pending requests"
          value={data.stats.pending}
          accent="taxi"
        />
        <StatCard
          label="Active bookings"
          value={data.stats.active}
          accent="sky"
        />
        <StatCard
          label="Completed"
          value={data.stats.completed}
          accent="tram"
        />
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-xl font-extrabold text-ink">
            Recent bookings
          </h3>
          <Link
            href="/dashboard/bookings"
            className="text-sm font-bold text-ink underline underline-offset-4 hover:text-tomato"
          >
            View all bookings
          </Link>
        </div>

        {data.recentBookings.length === 0 ? (
          <Card className="p-6 text-sm font-medium text-ink-muted">
            You have not sent any hire requests yet.
          </Card>
        ) : (
          <div className="space-y-4">
            {data.recentBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function OverviewPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Card className="p-8 text-sm font-medium text-ink-muted">
            Loading overview...
          </Card>
        </div>
      }
    >
      <OverviewContent />
    </Suspense>
  );
}
