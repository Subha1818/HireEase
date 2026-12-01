import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Car, Home, MapPin, ShieldCheck } from "lucide-react";
import { getAdminOverviewStats } from "@/lib/admin";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { InlineApproveButton } from "@/components/admin/inline-approve-button";
import { Sparkline } from "@/components/admin/sparkline";
import { PageHeader } from "@/components/layout/page-header";
import { CountUp } from "@/components/motion/count-up";
import { FadeUp } from "@/components/motion/fade-up";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function AdminKpiCard({
  label,
  value,
  subtext,
  sparkline,
  highlight = false,
}: {
  label: string;
  value: number;
  subtext: string;
  sparkline: number[];
  highlight?: boolean;
}) {
  return (
    <Card
      className={`p-5 ${
        highlight
          ? "border-ink/15 bg-lime text-ink"
          : "bg-card text-ink"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider opacity-75">
            {label}
          </p>
          <p className="mt-2 font-display text-3xl font-extrabold tracking-tight">
            <CountUp value={value} />
          </p>
        </div>
        <Sparkline
          data={sparkline}
          className={highlight ? "text-ink/75" : "text-slate-500"}
        />
      </div>
      <p className="mt-2 text-xs font-medium opacity-75">{subtext}</p>
    </Card>
  );
}

async function AdminOverviewContent() {
  const stats = await getAdminOverviewStats();

  const totalDist =
    stats.bookingStatusCounts.PENDING +
    stats.bookingStatusCounts.ACCEPTED +
    stats.bookingStatusCounts.COMPLETED +
    stats.bookingStatusCounts.REJECTED +
    stats.bookingStatusCounts.CANCELLED;

  const segments = [
    {
      key: "PENDING",
      label: "Pending",
      count: stats.bookingStatusCounts.PENDING,
      barClass: "bg-tan-500",
      dotClass: "bg-tan-500",
    },
    {
      key: "ACCEPTED",
      label: "Accepted",
      count: stats.bookingStatusCounts.ACCEPTED,
      barClass: "bg-lime",
      dotClass: "bg-lime",
    },
    {
      key: "COMPLETED",
      label: "Completed",
      count: stats.bookingStatusCounts.COMPLETED,
      barClass: "bg-ink",
      dotClass: "bg-ink",
    },
    {
      key: "REJECTED",
      label: "Rejected",
      count: stats.bookingStatusCounts.REJECTED,
      barClass: "bg-slate-500",
      dotClass: "bg-slate-500",
    },
    {
      key: "CANCELLED",
      label: "Cancelled",
      count: stats.bookingStatusCounts.CANCELLED,
      barClass: "bg-slate-200",
      dotClass: "bg-slate-400",
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Platform overview"
        description="Monitor signups, provider verification queue, bookings, and platform health."
        badge={<Badge variant="slate">Admin portal</Badge>}
        actions={
          <Link href="/admin/providers?status=PENDING">
            <Button variant="secondary" size="sm">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
              <span>Verification queue</span>
            </Button>
          </Link>
        }
      />

      <FadeUp>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AdminKpiCard
            label="Users"
            value={stats.totalUsers}
            subtext={`${stats.totalHirers} hirers registered`}
            sparkline={stats.usersSparkline}
          />
          <AdminKpiCard
            label="Providers"
            value={stats.totalProviders}
            subtext={
              stats.platformRatingCount > 0
                ? `${stats.platformRatingAvg.toFixed(1)} ★ avg (${stats.platformRatingCount} reviews)`
                : "No public reviews yet"
            }
            sparkline={stats.providersSparkline}
          />
          <AdminKpiCard
            label="Bookings"
            value={stats.totalBookings}
            subtext={`${stats.completedBookings} completed`}
            sparkline={stats.bookingsSparkline}
          />
          <AdminKpiCard
            label="Pending verifications"
            value={stats.pendingVerifications}
            subtext="Awaiting admin review"
            sparkline={stats.pendingSparkline}
            highlight={stats.pendingVerifications > 0}
          />
        </div>
      </FadeUp>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Needs attention */}
        <section className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold text-ink">
              Needs attention
            </h2>
            <Link
              href="/admin/providers?status=PENDING"
              className="text-sm font-semibold text-ink underline-offset-4 hover:underline"
            >
              View all ({stats.pendingVerifications})
            </Link>
          </div>

          {stats.pendingProviders.length === 0 ? (
            <Card className="bg-inset p-6 text-center text-sm font-medium text-muted-foreground">
              Verification queue is clear — no pending providers right now.
            </Card>
          ) : (
            <Stagger className="space-y-3">
              {stats.pendingProviders.map((p) => {
                const isDriver = p.type === "DRIVER";
                return (
                  <StaggerItem key={p.id}>
                    <Card className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3.5">
                        <Avatar
                          src={p.user.image}
                          name={p.user.name}
                          size="md"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="truncate font-bold text-ink">
                              {p.user.name}
                            </span>
                            <Badge variant={isDriver ? "slate" : "tan"}>
                              {isDriver ? (
                                <Car className="h-3 w-3" strokeWidth={2} />
                              ) : (
                                <Home className="h-3 w-3" strokeWidth={2} />
                              )}
                              <span>{isDriver ? "Driver" : "Maid"}</span>
                            </Badge>
                          </div>
                          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs font-medium text-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3" strokeWidth={1.75} />
                              {p.locality}, {p.city}
                            </span>
                            <span>·</span>
                            <span>
                              ₹{p.rateAmount.toLocaleString("en-IN")}{" "}
                              {RATE_UNIT_LABELS[p.rateUnit]}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <InlineApproveButton providerProfileId={p.id} />
                        <Link href={`/admin/providers/${p.id}`}>
                          <Button variant="secondary" size="sm">
                            <span>Review</span>
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              strokeWidth={2}
                            />
                          </Button>
                        </Link>
                      </div>
                    </Card>
                  </StaggerItem>
                );
              })}
            </Stagger>
          )}
        </section>

        {/* Booking status distribution */}
        <section className="space-y-4 lg:col-span-5">
          <h2 className="font-display text-lg font-extrabold text-ink">
            Booking status distribution
          </h2>
          <Card className="space-y-5 p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                All-time requests
              </span>
              <span className="font-display text-2xl font-extrabold text-ink">
                {totalDist}
              </span>
            </div>

            {totalDist === 0 ? (
              <div className="h-4 w-full rounded-full bg-inset" />
            ) : (
              <div className="flex h-4 w-full overflow-hidden rounded-full bg-inset">
                {segments.map((seg) => {
                  const pct = (seg.count / totalDist) * 100;
                  if (pct <= 0) return null;
                  return (
                    <div
                      key={seg.key}
                      style={{ width: `${pct}%` }}
                      className={`${seg.barClass} transition-all duration-300`}
                      title={`${seg.label}: ${seg.count}`}
                    />
                  );
                })}
              </div>
            )}

            <ul className="space-y-2.5 pt-1">
              {segments.map((seg) => {
                const pct =
                  totalDist > 0
                    ? Math.round((seg.count / totalDist) * 100)
                    : 0;
                return (
                  <li
                    key={seg.key}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="flex items-center gap-2 font-medium text-ink">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${seg.dotClass}`}
                      />
                      {seg.label}
                    </span>
                    <span className="font-semibold text-muted-foreground">
                      {seg.count}{" "}
                      <span className="text-xs font-normal">({pct}%)</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </Card>
        </section>
      </div>
    </div>
  );
}

export default function AdminOverviewPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="hx-skeleton h-16 w-72 rounded-2xl" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="hx-skeleton h-28 rounded-[20px]" />
            ))}
          </div>
          <div className="hx-skeleton h-64 rounded-[20px]" />
        </div>
      }
    >
      <AdminOverviewContent />
    </Suspense>
  );
}
