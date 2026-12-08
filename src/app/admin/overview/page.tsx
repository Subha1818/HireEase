import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { getAdminOverviewStats } from "@/lib/admin";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { InlineApproveButton } from "@/components/admin/inline-approve-button";
import { StatCard } from "@/components/dashboard/stat-card";
import { PageHeader } from "@/components/layout/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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
      barClass: "bg-[var(--dash-warning-text)]",
      dotClass: "bg-[var(--dash-warning-text)]",
    },
    {
      key: "ACCEPTED",
      label: "Accepted",
      count: stats.bookingStatusCounts.ACCEPTED,
      barClass: "bg-[var(--dash-success)]",
      dotClass: "bg-[var(--dash-success)]",
    },
    {
      key: "COMPLETED",
      label: "Completed",
      count: stats.bookingStatusCounts.COMPLETED,
      barClass: "bg-[var(--dash-ink)]",
      dotClass: "bg-[var(--dash-ink)]",
    },
    {
      key: "REJECTED",
      label: "Rejected",
      count: stats.bookingStatusCounts.REJECTED,
      barClass: "bg-status-danger",
      dotClass: "bg-status-danger",
    },
    {
      key: "CANCELLED",
      label: "Cancelled",
      count: stats.bookingStatusCounts.CANCELLED,
      barClass: "bg-[var(--dash-border-strong)]",
      dotClass: "bg-[var(--dash-border-strong)]",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform overview"
        description="Monitor signups, verification queue, bookings, and platform health."
        actions={
          <Link href="/admin/providers?status=PENDING">
            <Button variant="secondary" size="sm" className="rounded-full">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
              <span>Verification queue</span>
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label={`${stats.totalHirers} hirers registered`}
          value={stats.totalUsers.toLocaleString("en-IN")}
        />
        <StatCard
          label="Total providers"
          value={stats.totalProviders.toLocaleString("en-IN")}
        />
        <StatCard
          label={`${stats.completedBookings} completed`}
          value={stats.totalBookings.toLocaleString("en-IN")}
        />
        <StatCard
          label="Pending verifications"
          value={stats.pendingVerifications.toLocaleString("en-IN")}
          highlight={stats.pendingVerifications > 0}
          actions={
            <Link href="/admin/providers?status=PENDING">
              <Button
                variant={stats.pendingVerifications > 0 ? "default" : "secondary"}
                size="sm"
                className="rounded-full"
              >
                <span>Review queue</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Button>
            </Link>
          }
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Needs attention */}
        <section className="space-y-3 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[var(--dash-ink)]">
              Needs attention
            </h2>
            <Link
              href="/admin/providers?status=PENDING"
              className="text-xs font-medium text-[var(--dash-muted)] hover:text-[var(--dash-ink)]"
            >
              View all ({stats.pendingVerifications}) →
            </Link>
          </div>

          {stats.pendingProviders.length === 0 ? (
            <Card className="p-6 text-center text-sm text-[var(--dash-muted)]">
              Verification queue is clear — no pending providers right now.
            </Card>
          ) : (
            <Card className="divide-y divide-[var(--dash-border)] overflow-hidden">
              {stats.pendingProviders.map((p) => {
                const isDriver = p.type === "DRIVER";
                return (
                  <div
                    key={p.id}
                    className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar
                        src={p.user.image}
                        name={p.user.name}
                        size="md"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="truncate text-sm font-semibold text-[var(--dash-ink)]">
                            {p.user.name}
                          </span>
                          <span className="text-xs font-medium text-[var(--dash-muted)]">
                            {isDriver ? "Driver" : "Maid"}
                          </span>
                        </div>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-[var(--dash-muted)]">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" strokeWidth={1.75} />
                            {p.locality}, {p.city}
                          </span>
                          <span>·</span>
                          <span className="tabular-nums">
                            ₹{p.rateAmount.toLocaleString("en-IN")}{" "}
                            {RATE_UNIT_LABELS[p.rateUnit]}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <InlineApproveButton providerProfileId={p.id} />
                      <Link href={`/admin/providers/${p.id}`}>
                        <Button
                          variant="secondary"
                          size="sm"
                          className="rounded-full"
                        >
                          <span>Review</span>
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                        </Button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </Card>
          )}
        </section>

        {/* Booking status distribution */}
        <section className="space-y-3 lg:col-span-5">
          <h2 className="text-base font-semibold text-[var(--dash-ink)]">
            Booking status distribution
          </h2>
          <Card className="space-y-5 p-6">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-[var(--dash-muted)]">
                All-time requests
              </span>
              <span className="font-display text-2xl font-extrabold text-[var(--dash-ink)] tabular-nums">
                {totalDist}
              </span>
            </div>

            {totalDist === 0 ? (
              <div className="h-2.5 w-full rounded-full bg-[var(--dash-bg)]" />
            ) : (
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--dash-bg)]">
                {segments.map((seg) => {
                  const pct = (seg.count / totalDist) * 100;
                  if (pct <= 0) return null;
                  return (
                    <div
                      key={seg.key}
                      style={{ width: `${pct}%` }}
                      className={seg.barClass}
                      title={`${seg.label}: ${seg.count}`}
                    />
                  );
                })}
              </div>
            )}

            <ul className="space-y-2.5">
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
                    <span className="flex items-center gap-2 font-medium text-[var(--dash-ink)]">
                      <span
                        className={`h-2 w-2 rounded-full ${seg.dotClass}`}
                        aria-hidden="true"
                      />
                      {seg.label}
                    </span>
                    <span className="text-xs font-medium text-[var(--dash-muted)] tabular-nums">
                      {seg.count} ({pct}%)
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
          <div className="hx-skeleton h-14 w-64 rounded-2xl" />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="hx-skeleton h-28 rounded-[24px]" />
            ))}
          </div>
          <div className="hx-skeleton h-64 rounded-[24px]" />
        </div>
      }
    >
      <AdminOverviewContent />
    </Suspense>
  );
}
