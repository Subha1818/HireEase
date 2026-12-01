import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Inbox,
  Phone,
  Star,
} from "lucide-react";
import { auth } from "@/auth";
import { getHirerOverview, getProviderOverview } from "@/lib/dashboard";
import { prisma } from "@/lib/prisma";
import { AvailabilityToggle } from "@/components/dashboard/availability-toggle";
import { QuickSearchHero } from "@/components/hirer/quick-search-hero";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { FadeUp } from "@/components/motion/fade-up";
import { EmptyState } from "@/components/providers/empty-state";
import { VerificationStatusBanner } from "@/components/provider/verification-status-banner";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(new Date(d));
}

function BookingStatusPill({ status }: { status: string }) {
  const map: Record<
    string,
    { label: string; dot: string; variant: "pending" | "accepted" | "completed" | "danger" }
  > = {
    PENDING: { label: "Pending", dot: "bg-status-pending", variant: "pending" },
    ACCEPTED: { label: "Accepted", dot: "bg-status-accepted", variant: "accepted" },
    COMPLETED: { label: "Completed", dot: "bg-status-completed", variant: "completed" },
    REJECTED: { label: "Rejected", dot: "bg-status-danger", variant: "danger" },
    CANCELLED: { label: "Cancelled", dot: "bg-status-danger", variant: "danger" },
  };
  const cfg = map[status] ?? map.PENDING;
  return (
    <Badge variant={cfg.variant}>
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
      <span>{cfg.label}</span>
    </Badge>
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
      <div className="space-y-6">
        <PageHeader
          title={`Hello, ${data.userName ?? "there"}`}
          description="Your requests, upcoming shifts, and profile health at a glance."
        />

        {!data.hasProfile ? (
          <div className="flex flex-col gap-4 rounded-[14px] border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-status-pending"
                strokeWidth={1.75}
              />
              <div className="space-y-0.5">
                <p className="text-[15px] font-semibold text-ink">
                  Complete your provider profile
                </p>
                <p className="text-sm text-text-secondary">
                  Add your service type, rates, and timings so families can find
                  and hire you.
                </p>
              </div>
            </div>

            <Link href="/dashboard/profile" className="shrink-0">
              <Button variant="default" size="sm">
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
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs leading-4 font-medium text-text-secondary">
                New requests
              </p>
              {data.stats.pending > 0 && (
                <span
                  className="h-2 w-2 rounded-full bg-lime ring-1 ring-ink/20"
                  aria-hidden="true"
                />
              )}
            </div>
            <p className="mt-2 text-[28px] leading-8 font-semibold text-ink tabular-nums">
              {data.stats.pending}
            </p>
          </Card>

          <Card className="p-5">
            <p className="text-xs leading-4 font-medium text-text-secondary">
              Upcoming
            </p>
            <p className="mt-2 text-[28px] leading-8 font-semibold text-ink tabular-nums">
              {data.stats.active}
            </p>
          </Card>

          <Card className="p-5">
            <p className="text-xs leading-4 font-medium text-text-secondary">
              Completed
            </p>
            <p className="mt-2 text-[28px] leading-8 font-semibold text-ink tabular-nums">
              {data.stats.completed}
            </p>
          </Card>

          <Card className="p-5">
            <p className="text-xs leading-4 font-medium text-text-secondary">
              Average rating
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-[28px] leading-8 font-semibold text-ink tabular-nums">
              {data.ratingCount > 0 ? (
                <>
                  <span>{data.ratingAvg.toFixed(1)}</span>
                  <Star
                    className="h-5 w-5 fill-ink text-ink"
                    strokeWidth={1.75}
                  />
                </>
              ) : (
                "New"
              )}
            </p>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* This week */}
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
                        <span className="rounded-[10px] border border-border bg-inset px-3 py-1.5 text-center text-xs font-medium text-ink">
                          {formatDate(booking.startDate)}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            {booking.counterparty.name ?? "Hirer"}
                          </p>
                          <p className="text-xs text-text-secondary">
                            {booking.locality} · {booking.startTime} to{" "}
                            {booking.endTime}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-text-secondary"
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
                {data.completeness.percent >= 100 ? (
                  <Card className="flex items-center justify-between gap-3 p-4">
                    <div className="flex items-center gap-2.5 text-sm font-medium text-ink">
                      <CheckCircle2
                        className="h-4 w-4 text-lime-text"
                        strokeWidth={2}
                      />
                      <span>Profile complete</span>
                    </div>
                    <span className="text-xs font-medium text-text-secondary tabular-nums">
                      100%
                    </span>
                  </Card>
                ) : (
                  <Card className="space-y-4 p-5">
                    <div className="flex items-center justify-between text-sm font-medium">
                      <span className="text-ink tabular-nums">
                        {data.completeness.percent}% complete
                      </span>
                      <span className="text-xs text-text-secondary tabular-nums">
                        {data.completeness.items.filter((i) => i.done).length}/
                        {data.completeness.items.length}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-inset">
                      <div
                        className="h-full rounded-full bg-ink"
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
                                ? "bg-status-accepted-bg text-status-accepted"
                                : "border border-border bg-inset text-text-muted"
                            }`}
                          >
                            {item.done && (
                              <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                            )}
                          </span>
                          <span
                            className={
                              item.done ? "text-ink" : "text-text-secondary"
                            }
                          >
                            {item.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
              </Section>
            </div>
          )}
        </div>

        {/* Latest reviews */}
        <Section
          title="Latest reviews"
          linkLabel="All reviews"
          linkHref="/dashboard/reviews"
        >
          {data.latestReviews.length === 0 ? (
            <Card className="p-5 text-sm text-text-secondary">
              No reviews yet. Families can rate your work once a booking is
              completed.
            </Card>
          ) : (
            <Card className="divide-y divide-border overflow-hidden">
              {data.latestReviews.map((rev) => (
                <div key={rev.id} className="space-y-1.5 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-ink">
                      {rev.hirerName ?? "Hirer"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink tabular-nums">
                      <Star className="h-3.5 w-3.5 fill-ink text-ink" />
                      {rev.rating.toFixed(1)}
                    </span>
                  </div>
                  {rev.comment && (
                    <p className="text-sm text-text-secondary">{rev.comment}</p>
                  )}
                </div>
              ))}
            </Card>
          )}
        </Section>
      </div>
    );
  }

  // HIRER OVERVIEW
  const data = await getHirerOverview(user.id);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        description="Search for trusted drivers and maids or track your active bookings."
      />

      <FadeUp>
        <QuickSearchHero />
      </FadeUp>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs leading-4 font-medium text-text-secondary">
              Pending requests
            </p>
            <Inbox className="h-4 w-4 text-text-secondary" strokeWidth={1.75} />
          </div>
          <p className="mt-2 text-[28px] leading-8 font-semibold text-ink tabular-nums">
            {data.stats.pending}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs leading-4 font-medium text-text-secondary">
              Active bookings
            </p>
            <Calendar
              className="h-4 w-4 text-text-secondary"
              strokeWidth={1.75}
            />
          </div>
          <p className="mt-2 text-[28px] leading-8 font-semibold text-ink tabular-nums">
            {data.stats.active}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs leading-4 font-medium text-text-secondary">
              Completed
            </p>
            <CheckCircle2
              className="h-4 w-4 text-text-secondary"
              strokeWidth={1.75}
            />
          </div>
          <p className="mt-2 text-[28px] leading-8 font-semibold text-ink tabular-nums">
            {data.stats.completed}
          </p>
        </Card>
      </div>

      <Section title="Next booking">
        {data.nextBooking ? (
          <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <Avatar
                src={data.nextBooking.counterparty.image}
                name={data.nextBooking.counterparty.name}
                size="lg"
              />
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      data.nextBooking.provider.type === "DRIVER"
                        ? "bg-category-driver"
                        : "bg-category-maid"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    Confirmed{" "}
                    {data.nextBooking.provider.type === "DRIVER"
                      ? "Driver"
                      : "Maid"}
                  </span>
                </p>
                <p className="text-[15px] font-semibold text-ink">
                  {data.nextBooking.counterparty.name ?? "Provider"}
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-text-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {formatDate(data.nextBooking.startDate)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {data.nextBooking.startTime} to {data.nextBooking.endTime}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {data.nextBooking.counterparty.phone && (
                <a href={`tel:${data.nextBooking.counterparty.phone}`}>
                  <Button variant="default" size="sm">
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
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
          <Card className="p-5 text-sm text-text-secondary">
            You have not sent any hire requests yet.
          </Card>
        ) : (
          <Card className="divide-y divide-border overflow-hidden">
            {data.recentBookings.map((booking) => (
              <Link
                key={booking.id}
                href={`/dashboard/bookings/${booking.id}`}
                className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-inset"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar
                    src={booking.counterparty.image}
                    name={booking.counterparty.name}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">
                      {booking.counterparty.name ?? "Provider"}
                    </p>
                    <p className="truncate text-xs text-text-secondary">
                      {formatDate(booking.startDate)} · {booking.startTime}–
                      {booking.endTime} · {booking.locality}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <BookingStatusPill status={booking.status} />
                  <ArrowRight
                    className="h-4 w-4 text-text-secondary"
                    strokeWidth={1.75}
                  />
                </div>
              </Link>
            ))}
          </Card>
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
          <div className="hx-skeleton h-14 w-64 rounded-[14px]" />
          <div className="hx-skeleton h-40 rounded-[14px]" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="hx-skeleton h-24 rounded-[14px]" />
            <div className="hx-skeleton h-24 rounded-[14px]" />
            <div className="hx-skeleton h-24 rounded-[14px]" />
          </div>
        </div>
      }
    >
      <OverviewContent />
    </Suspense>
  );
}
