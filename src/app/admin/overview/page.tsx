import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { getAdminOverviewStats } from "@/lib/admin";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { InlineApproveButton } from "@/components/admin/inline-approve-button";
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
      barClass: "bg-status-pending",
      dotClass: "bg-status-pending",
    },
    {
      key: "ACCEPTED",
      label: "Accepted",
      count: stats.bookingStatusCounts.ACCEPTED,
      barClass: "bg-lime-text",
      dotClass: "bg-lime-text",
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
      barClass: "bg-status-danger",
      dotClass: "bg-status-danger",
    },
    {
      key: "CANCELLED",
      label: "Cancelled",
      count: stats.bookingStatusCounts.CANCELLED,
      barClass: "bg-border-strong",
      dotClass: "bg-border-strong",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform overview"
        description="Monitor signups, verification queue, bookings, and platform health."
        actions={
          <Link href="/admin/providers?status=PENDING">
            <Button variant="secondary" size="sm">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
              <span>Verification queue</span>
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5">
          <p className="text-xs leading-4 font-medium text-text-secondary">
            Users
          </p>
          <p className="mt-2 text-[28px] leading-8 font-semibold text-ink tabular-nums">
            {stats.totalUsers.toLocaleString("en-IN")}
          </p>
          <p className="mt-1.5 text-xs text-text-secondary">
            {stats.totalHirers} hirers registered
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-xs leading-4 font-medium text-text-secondary">
            Providers
          </p>
          <p className="mt-2 text-[28px] leading-8 font-semibold text-ink tabular-nums">
            {stats.totalProviders.toLocaleString("en-IN")}
          </p>
          <p className="mt-1.5 text-xs text-text-secondary">
            {stats.platformRatingCount > 0
              ? `${stats.platformRatingAvg.toFixed(1)} avg (${stats.platformRatingCount} reviews)`
              : "No public reviews yet"}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-xs leading-4 font-medium text-text-secondary">
            Bookings
          </p>
          <p className="mt-2 text-[28px] leading-8 font-semibold text-ink tabular-nums">
            {stats.totalBookings.toLocaleString("en-IN")}
          </p>
          <p className="mt-1.5 text-xs text-text-secondary">
            {stats.completedBookings} completed
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs leading-4 font-medium text-text-secondary">
              Pending verifications
            </p>
            {stats.pendingVerifications > 0 && (
              <span
                className="h-2 w-2 rounded-full bg-lime ring-1 ring-ink/20"
                aria-hidden="true"
              />
            )}
          </div>
          <p className="mt-2 text-[28px] leading-8 font-semibold text-ink tabular-nums">
            {stats.pendingVerifications.toLocaleString("en-IN")}
          </p>
          <Link
            href="/admin/providers?status=PENDING"
            className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-ink underline-offset-4 hover:underline"
          >
            <span>Review queue</span>
            <ArrowRight className="h-3 w-3" strokeWidth={2} />
          </Link>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Needs attention */}
        <section className="space-y-3 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] leading-[22px] font-semibold text-ink">
              Needs attention
            </h2>
            <Link
              href="/admin/providers?status=PENDING"
              className="text-xs font-medium text-text-secondary hover:text-ink"
            >
              View all ({stats.pendingVerifications})
            </Link>
          </div>

          {stats.pendingProviders.length === 0 ? (
            <Card className="p-6 text-center text-sm text-text-secondary">
              Verification queue is clear — no pending providers right now.
            </Card>
          ) : (
            <Card className="divide-y divide-border overflow-hidden">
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
                          <span className="truncate text-sm font-semibold text-ink">
                            {p.user.name}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isDriver
                                  ? "bg-category-driver"
                                  : "bg-category-maid"
                              }`}
                              aria-hidden="true"
                            />
                            <span>{isDriver ? "Driver" : "Maid"}</span>
                          </span>
                        </div>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-text-secondary">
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
                        <Button variant="secondary" size="sm">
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
          <h2 className="text-[15px] leading-[22px] font-semibold text-ink">
            Booking status distribution
          </h2>
          <Card className="space-y-5 p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-text-secondary">
                All-time requests
              </span>
              <span className="text-xl font-semibold text-ink tabular-nums">
                {totalDist}
              </span>
            </div>

            {totalDist === 0 ? (
              <div className="h-2.5 w-full rounded-full bg-inset" />
            ) : (
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-inset">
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
                    <span className="flex items-center gap-2 font-medium text-ink">
                      <span
                        className={`h-2 w-2 rounded-full ${seg.dotClass}`}
                        aria-hidden="true"
                      />
                      {seg.label}
                    </span>
                    <span className="text-xs font-medium text-text-secondary tabular-nums">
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
          <div className="hx-skeleton h-14 w-64 rounded-[14px]" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="hx-skeleton h-28 rounded-[14px]" />
            ))}
          </div>
          <div className="hx-skeleton h-64 rounded-[14px]" />
        </div>
      }
    >
      <AdminOverviewContent />
    </Suspense>
  );
}
