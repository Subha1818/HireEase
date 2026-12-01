import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Phone,
  Star,
} from "lucide-react";
import { auth } from "@/auth";
import { getHirerOverview, getProviderOverview } from "@/lib/dashboard";
import { prisma } from "@/lib/prisma";
import { BookingCard } from "@/components/bookings/booking-card";
import { AvailabilityToggle } from "@/components/dashboard/availability-toggle";
import { QuickSearchHero } from "@/components/hirer/quick-search-hero";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { CountUp } from "@/components/motion/count-up";
import { FadeUp } from "@/components/motion/fade-up";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { VerificationStatusBanner } from "@/components/provider/verification-status-banner";
import { EmptyState } from "@/components/providers/empty-state";
import { VerificationBadge } from "@/components/providers/verification-badge";
import { ReviewCard } from "@/components/reviews/review-card";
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
      <div className="space-y-8">
        <PageHeader
          title={`Hello, ${data.userName ?? "there"}`}
          description="Your requests, upcoming shifts, and profile health at a glance."
          actions={
            data.verificationStatus ? (
              <VerificationBadge status={data.verificationStatus} />
            ) : undefined
          }
        />

        {!data.hasProfile ? (
          <div className="flex flex-col gap-4 rounded-[20px] border border-ink bg-lime p-6 text-ink sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                <AlertCircle className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-ink">
                  Complete your provider profile
                </h3>
                <p className="text-sm font-medium text-ink/85">
                  Add your service type, rates, and timings so families can find
                  and hire you.
                </p>
              </div>
            </div>

            <Link href="/dashboard/profile" className="shrink-0">
              <Button variant="default">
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[20px] border border-border bg-tan-100 p-5 text-tan-700">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wide">
                New requests
              </p>
              {data.stats.pending > 0 && (
                <span
                  className="hx-pulse-dot h-2.5 w-2.5 rounded-full bg-tan-700"
                  aria-hidden="true"
                />
              )}
            </div>
            <p className="mt-2 text-3xl font-bold text-ink">
              <CountUp value={data.stats.pending} />
            </p>
          </div>

          <div className="rounded-[20px] border border-border bg-lime p-5 text-ink">
            <p className="text-xs font-bold uppercase tracking-wide">
              Upcoming
            </p>
            <p className="mt-2 text-3xl font-bold">
              <CountUp value={data.stats.active} />
            </p>
          </div>

          <div className="rounded-[20px] border border-border bg-slate-100 p-5 text-slate-700">
            <p className="text-xs font-bold uppercase tracking-wide">
              Completed
            </p>
            <p className="mt-2 text-3xl font-bold text-ink">
              <CountUp value={data.stats.completed} />
            </p>
          </div>

          <div className="rounded-[20px] border border-border bg-card p-5 text-foreground">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Average rating
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-3xl font-bold text-ink">
              {data.ratingCount > 0 ? (
                <>
                  <CountUp value={data.ratingAvg} decimals={1} />
                  <Star className="h-5 w-5 fill-lime text-ink" strokeWidth={1.75} />
                </>
              ) : (
                "New"
              )}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* This week compact schedule */}
          <div className="lg:col-span-7">
            <Section
              title="This week"
              linkLabel="All bookings"
              linkHref="/dashboard/bookings"
            >
              {data.upcomingBookings.length === 0 ? (
                <EmptyState
                  title="No upcoming bookings"
                  description="Accepted requests will show up here with shift hours and contact details."
                />
              ) : (
                <Card className="divide-y divide-border overflow-hidden">
                  {data.upcomingBookings.map((booking) => (
                    <Link
                      key={booking.id}
                      href={`/dashboard/bookings/${booking.id}`}
                      className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-inset"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl border border-border bg-tan-100 px-3 py-1.5 text-center text-xs font-bold text-tan-700">
                          {formatDate(booking.startDate)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            {booking.counterparty.name ?? "Hirer"}
                          </p>
                          <p className="text-xs font-medium text-muted-foreground">
                            {booking.locality} · {booking.startTime} to{" "}
                            {booking.endTime}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-muted-foreground"
                        strokeWidth={1.75}
                      />
                    </Link>
                  ))}
                </Card>
              )}
            </Section>
          </div>

          {/* Profile completeness */}
          {data.hasProfile && (
            <div className="lg:col-span-5">
              <Section
                title="Profile completeness"
                linkLabel="Edit"
                linkHref="/dashboard/profile"
              >
                <Card className="space-y-4 p-5">
                  <div className="flex items-center justify-between text-sm font-semibold">
                    <span>{data.completeness.percent}% complete</span>
                    <span className="text-xs text-muted-foreground">
                      {data.completeness.items.filter((i) => i.done).length}/
                      {data.completeness.items.length}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-inset">
                    <div
                      className="h-full rounded-full bg-lime"
                      style={{ width: `${data.completeness.percent}%` }}
                    />
                  </div>
                  <ul className="space-y-2 pt-1">
                    {data.completeness.items.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-center gap-2 text-xs font-medium"
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full ${
                            item.done
                              ? "bg-lime text-ink"
                              : "border border-border bg-inset text-muted-foreground"
                          }`}
                        >
                          {item.done && <Check className="h-2.5 w-2.5" strokeWidth={2.5} />}
                        </span>
                        <span
                          className={
                            item.done ? "text-ink" : "text-muted-foreground"
                          }
                        >
                          {item.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Section>
            </div>
          )}
        </div>

        {/* Latest 3 reviews */}
        <Section
          title="Latest reviews"
          linkLabel="All reviews"
          linkHref="/dashboard/reviews"
        >
          {data.latestReviews.length === 0 ? (
            <Card className="p-6 text-sm font-medium text-muted-foreground">
              No reviews yet. Families can rate your work once a booking is
              completed.
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {data.latestReviews.map((rev) => (
                <ReviewCard key={rev.id} review={rev} />
              ))}
            </div>
          )}
        </Section>
      </div>
    );
  }

  // HIRER OVERVIEW
  const data = await getHirerOverview(user.id);

  return (
    <div className="space-y-8">
      <FadeUp>
        <QuickSearchHero />
      </FadeUp>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-[20px] border border-border bg-tan-100 p-5 text-tan-700">
          <p className="text-xs font-bold uppercase tracking-wide">
            Pending requests
          </p>
          <p className="mt-2 text-3xl font-bold text-ink">
            <CountUp value={data.stats.pending} />
          </p>
        </div>

        <div className="rounded-[20px] border border-border bg-lime p-5 text-ink">
          <p className="text-xs font-bold uppercase tracking-wide">
            Active bookings
          </p>
          <p className="mt-2 text-3xl font-bold">
            <CountUp value={data.stats.active} />
          </p>
        </div>

        <div className="rounded-[20px] border border-border bg-slate-100 p-5 text-slate-700">
          <p className="text-xs font-bold uppercase tracking-wide">
            Completed
          </p>
          <p className="mt-2 text-3xl font-bold text-ink">
            <CountUp value={data.stats.completed} />
          </p>
        </div>
      </div>

      <Section title="Next booking">
        {data.nextBooking ? (
          <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <Avatar
                src={data.nextBooking.counterparty.image}
                name={data.nextBooking.counterparty.name}
                size="lg"
              />
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wide text-lime-text">
                  Confirmed {data.nextBooking.provider.type === "DRIVER" ? "Driver" : "Maid"}
                </p>
                <h4 className="text-lg font-semibold text-ink">
                  {data.nextBooking.counterparty.name ?? "Provider"}
                </h4>
                <div className="flex flex-wrap gap-4 text-xs font-medium text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-ink" strokeWidth={1.75} />
                    {formatDate(data.nextBooking.startDate)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-ink" strokeWidth={1.75} />
                    {data.nextBooking.startTime} to {data.nextBooking.endTime}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {data.nextBooking.counterparty.phone && (
                <a href={`tel:${data.nextBooking.counterparty.phone}`}>
                  <Button variant="accent" size="sm">
                    <Phone className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>{data.nextBooking.counterparty.phone}</span>
                  </Button>
                </a>
              )}
              <Link href={`/dashboard/bookings/${data.nextBooking.id}`}>
                <Button variant="secondary" size="sm">
                  Details
                </Button>
              </Link>
            </div>
          </Card>
        ) : (
          <EmptyState
            title="No upcoming confirmed bookings"
            description="Browse verified drivers and maids near you and send a hire request."
            actionLabel="Find providers"
            actionHref="/providers"
          />
        )}
      </Section>

      <Section
        title="Recent bookings"
        linkLabel="View all bookings"
        linkHref="/dashboard/bookings"
      >
        {data.recentBookings.length === 0 ? (
          <Card className="p-6 text-sm font-medium text-muted-foreground">
            You have not sent any hire requests yet.
          </Card>
        ) : (
          <Stagger className="space-y-4">
            {data.recentBookings.map((booking, index) => (
              <StaggerItem key={booking.id} index={index}>
                <BookingCard booking={booking} />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </Section>
    </div>
  );
}

export default function OverviewPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Card className="h-44 hx-skeleton" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card className="h-24 hx-skeleton" />
            <Card className="h-24 hx-skeleton" />
            <Card className="h-24 hx-skeleton" />
          </div>
        </div>
      }
    >
      <OverviewContent />
    </Suspense>
  );
}
