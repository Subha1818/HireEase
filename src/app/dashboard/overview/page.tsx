import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertCircle, ArrowRight, Check, Star } from "lucide-react";
import { auth } from "@/auth";
import { getHirerOverview, getProviderOverview } from "@/lib/dashboard";
import { prisma } from "@/lib/prisma";
import { BookingRow } from "@/components/bookings/booking-row";
import { AvailabilityToggle } from "@/components/dashboard/availability-toggle";
import { InlineBookingResponse } from "@/components/dashboard/inline-booking-response";
import { StatCard } from "@/components/dashboard/stat-card";
import { QuickSearchHero } from "@/components/hirer/quick-search-hero";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/providers/empty-state";
import { VerificationStatusBanner } from "@/components/provider/verification-status-banner";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(new Date(d));
}

function getFirstName(name: string | null | undefined, fallback = "there") {
  const first = name?.trim().split(/\s+/)[0];
  return first || fallback;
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

  // PROVIDER OVERVIEW (Mockup 3)
  if (user.role === "PROVIDER") {
    const data = await getProviderOverview(user.id);
    const firstName = getFirstName(data.userName);
    const nextShift = data.upcomingBookings[0] ?? null;

    return (
      <div className="space-y-6">
        <PageHeader
          title={`Hello, ${firstName}`}
          description="Requests, shifts and reviews at a glance."
        />

        {!data.hasProfile ? (
          <div className="flex flex-col gap-4 rounded-[var(--dash-radius-card)] border border-[var(--dash-border)] bg-[var(--dash-surface)] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--dash-warning-text)]"
                strokeWidth={1.75}
              />
              <div className="space-y-0.5">
                <p className="text-[15px] font-semibold text-[var(--dash-ink)]">
                  Complete your provider profile
                </p>
                <p className="text-sm text-[var(--dash-muted)]">
                  Add your service type, rates, and timings so families can find
                  and hire you.
                </p>
              </div>
            </div>

            <Link href="/dashboard/profile" className="shrink-0">
              <Button variant="default" className="rounded-full">
                <span>Create profile</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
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

        {/* 4 StatCards (2x2 on mobile, 4-col on desktop) */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            label="New requests"
            value={data.stats.pending}
            highlight={data.stats.pending > 0}
            className={
              data.stats.pending > 0 ? "col-span-2 sm:col-span-1" : undefined
            }
            actions={
              data.stats.pending > 0 && data.latestPendingBookingId ? (
                <InlineBookingResponse
                  bookingId={data.latestPendingBookingId}
                />
              ) : undefined
            }
          />
          <StatCard label="Upcoming" value={data.stats.active} />
          <StatCard label="Completed" value={data.stats.completed} />
          <StatCard
            label="Average rating"
            value={
              data.ratingCount > 0 ? (
                <span className="inline-flex items-center gap-1.5">
                  <span>{data.ratingAvg.toFixed(1)}</span>
                  <Star
                    className="h-6 w-6 fill-[var(--dash-ink)] text-[var(--dash-ink)]"
                    strokeWidth={1.5}
                  />
                </span>
              ) : (
                "New"
              )
            }
          />
        </div>

        {/* Black "This week · next shift" hero card */}
        {nextShift ? (
          <div className="flex flex-col justify-between gap-5 rounded-[var(--dash-radius-hero)] bg-[var(--dash-ink)] p-7 text-white sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-white/70">
                This week · next shift
              </p>
              <p className="font-display text-2xl leading-tight font-extrabold tracking-[-0.03em] text-[var(--dash-lime)] sm:text-[32px]">
                {formatDate(nextShift.startDate)} · {nextShift.startTime}–
                {nextShift.endTime}
              </p>
              <p className="text-sm text-white/80">
                {nextShift.locality} ·{" "}
                {nextShift.counterparty.name ?? "Hirer"}
              </p>
            </div>

            <Link
              href={`/dashboard/bookings/${nextShift.id}`}
              className="shrink-0"
            >
              <Button
                variant="accent"
                className="min-h-[44px] rounded-full px-6 font-semibold"
              >
                View booking
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col justify-between gap-4 rounded-[var(--dash-radius-hero)] bg-[var(--dash-ink)] p-7 text-white sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-xs font-medium text-white/70">
                This week · next shift
              </p>
              <p className="font-display text-xl font-extrabold tracking-[-0.03em] text-[var(--dash-lime)] sm:text-2xl">
                No upcoming shifts yet
              </p>
              <p className="text-sm text-white/75">
                Accepted requests will appear here with shift hours and
                location.
              </p>
            </div>
            <Link href="/dashboard/bookings" className="shrink-0">
              <Button
                variant="accent"
                className="min-h-[44px] rounded-full px-6 font-semibold"
              >
                View bookings
              </Button>
            </Link>
          </div>
        )}

        {/* Profile completeness: hidden at 100%, shown only when < 100% */}
        {data.hasProfile && data.completeness.percent < 100 && (
          <Card className="space-y-4 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-[var(--dash-ink)]">
                  Complete your profile ({data.completeness.percent}%)
                </h2>
                <p className="text-xs text-[var(--dash-muted)]">
                  Finish the missing items below so more families discover you.
                </p>
              </div>
              <Link href="/dashboard/profile">
                <Button
                  variant="secondary"
                  size="sm"
                  className="rounded-full"
                >
                  Edit profile
                </Button>
              </Link>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--dash-bg)]">
              <div
                className="h-full rounded-full bg-[var(--dash-lime)]"
                style={{ width: `${data.completeness.percent}%` }}
              />
            </div>

            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {data.completeness.items.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2 text-xs font-medium"
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full ${
                      item.done
                        ? "bg-[var(--dash-success-bg)] text-[var(--dash-success-text)]"
                        : "border border-[var(--dash-border)] bg-[var(--dash-bg)] text-[var(--dash-muted)]"
                    }`}
                  >
                    {item.done && <Check className="h-2.5 w-2.5" strokeWidth={2.5} />}
                  </span>
                  <span
                    className={
                      item.done
                        ? "text-[var(--dash-ink)]"
                        : "text-[var(--dash-muted)]"
                    }
                  >
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Latest reviews: two-column cards */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[var(--dash-ink)]">
              Latest reviews
            </h2>
            <Link
              href="/dashboard/reviews"
              className="text-xs font-medium text-[var(--dash-muted)] hover:text-[var(--dash-ink)]"
            >
              All reviews →
            </Link>
          </div>

          {data.latestReviews.length === 0 ? (
            <Card className="p-6 text-sm text-[var(--dash-muted)]">
              No reviews yet. Families can rate your work once a booking is
              completed.
            </Card>
          ) : (
            <Card className="grid grid-cols-1 divide-y divide-[var(--dash-border)] overflow-hidden md:grid-cols-2 md:divide-x md:divide-y-0">
              {data.latestReviews.slice(0, 2).map((rev) => (
                <div key={rev.id} className="flex items-start gap-3.5 p-6">
                  <Avatar name={rev.hirerName} size="md" />
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-sm font-semibold text-[var(--dash-ink)]">
                        {rev.hirerName ?? "Hirer"}
                      </span>
                      <span
                        className="inline-flex items-center gap-0.5 text-[var(--dash-ink)]"
                        aria-label={`${rev.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < rev.rating
                                ? "fill-[var(--dash-ink)] text-[var(--dash-ink)]"
                                : "text-[var(--dash-border-strong)]"
                            }`}
                          />
                        ))}
                      </span>
                      <span className="text-[var(--dash-muted)]">
                        · {formatDate(rev.createdAt)}
                      </span>
                    </div>
                    {rev.comment && (
                      <p className="text-sm leading-relaxed text-[var(--dash-muted)]">
                        {rev.comment}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </Card>
          )}
        </section>
      </div>
    );
  }

  // HIRER OVERVIEW (Mockup 2)
  const data = await getHirerOverview(user.id);
  const firstName = getFirstName(data.userName);

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Hi, ${firstName}`}
        description="Your next booking and everything pending."
      />

      {/* HERO: Black "Next booking" card */}
      {data.nextBooking ? (
        <div className="flex flex-col justify-between gap-6 rounded-[var(--dash-radius-hero)] bg-[var(--dash-ink)] p-7 text-white lg:flex-row lg:items-center">
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full bg-[var(--dash-lime)] px-3 py-1 text-xs font-semibold text-[var(--dash-ink)]">
              Confirmed{" "}
              {data.nextBooking.provider.type === "DRIVER"
                ? "driver"
                : "maid"}
            </span>
            <p className="font-display text-3xl leading-none font-extrabold tracking-[-0.03em] text-[var(--dash-lime)] sm:text-[38px]">
              {formatDate(data.nextBooking.startDate)}
            </p>
            <p className="text-sm text-white/80">
              {data.nextBooking.startTime} – {data.nextBooking.endTime} ·{" "}
              {data.nextBooking.locality}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex items-center gap-3.5">
              <Avatar
                src={data.nextBooking.counterparty.image}
                name={data.nextBooking.counterparty.name}
                size="lg"
              />
              <div>
                <p className="text-base font-semibold text-white">
                  {data.nextBooking.counterparty.name ?? "Provider"}
                </p>
                <p className="text-xs text-white/75">
                  {data.nextBooking.provider.type === "DRIVER"
                    ? "Personal driver"
                    : "Home maid"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-stretch">
              {data.nextBooking.counterparty.phone && (
                <a href={`tel:${data.nextBooking.counterparty.phone}`}>
                  <Button
                    variant="accent"
                    className="min-h-[40px] w-full rounded-full px-5 font-semibold"
                  >
                    Call {data.nextBooking.counterparty.phone}
                  </Button>
                </a>
              )}
              <Link href={`/dashboard/bookings/${data.nextBooking.id}`}>
                <Button
                  variant="outline"
                  className="min-h-[40px] w-full rounded-full border-white/25 bg-transparent px-5 text-white hover:border-white/50 hover:bg-white/10"
                >
                  Details
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-between gap-5 rounded-[var(--dash-radius-hero)] bg-[var(--dash-ink)] p-7 text-white sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <span className="inline-flex items-center rounded-full bg-[var(--dash-lime)] px-3 py-1 text-xs font-semibold text-[var(--dash-ink)]">
              Ready to hire
            </span>
            <p className="font-display text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl">
              No upcoming bookings yet
            </p>
            <p className="text-sm text-white/75">
              Browse verified drivers and maids near you and send a request.
            </p>
          </div>
          <Link href="/providers" className="shrink-0">
            <Button
              variant="accent"
              className="min-h-[44px] rounded-full px-6 font-semibold"
            >
              Find someone
            </Button>
          </Link>
        </div>
      )}

      {/* Slim combined inline stats + compact city search bar */}
      <Card className="flex flex-col justify-between gap-5 p-5 lg:flex-row lg:items-center">
        <div className="grid grid-cols-3 gap-6 sm:flex sm:items-center sm:gap-10">
          <div>
            <p className="font-display text-2xl font-extrabold text-[var(--dash-ink)] tabular-nums">
              {data.stats.pending}
            </p>
            <p className="text-xs font-medium text-[var(--dash-muted)]">
              Pending
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold text-[var(--dash-ink)] tabular-nums">
              {data.stats.active}
            </p>
            <p className="text-xs font-medium text-[var(--dash-muted)]">
              Active
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold text-[var(--dash-ink)] tabular-nums">
              {data.stats.completed}
            </p>
            <p className="text-xs font-medium text-[var(--dash-muted)]">
              Completed
            </p>
          </div>
        </div>

        <div className="lg:w-auto">
          <QuickSearchHero />
        </div>
      </Card>

      {/* Recent bookings clickable rows */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[var(--dash-ink)]">
            Recent bookings
          </h2>
          <Link
            href="/dashboard/bookings"
            className="text-xs font-medium text-[var(--dash-muted)] hover:text-[var(--dash-ink)]"
          >
            View all →
          </Link>
        </div>

        {data.recentBookings.length === 0 ? (
          <EmptyState
            title="No completed bookings yet"
            description="Find verified drivers and maids near you to send your first request."
            actionLabel="Find someone →"
            actionHref="/providers"
          />
        ) : (
          <Card className="divide-y divide-[var(--dash-border)] overflow-hidden">
            {data.recentBookings.map((booking) => (
              <BookingRow key={booking.id} booking={booking} />
            ))}
          </Card>
        )}
      </section>
    </div>
  );
}

export default function OverviewPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="hx-skeleton h-14 w-64 rounded-2xl" />
          <div className="hx-skeleton h-44 rounded-[28px]" />
          <div className="hx-skeleton h-20 rounded-[24px]" />
          <div className="hx-skeleton h-48 rounded-[24px]" />
        </div>
      }
    >
      <OverviewContent />
    </Suspense>
  );
}
