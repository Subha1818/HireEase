import { Suspense } from "react";
import Link from "next/link";
import type { VerificationStatus } from "@prisma/client";
import { Search } from "lucide-react";
import { getAdminProviders } from "@/lib/admin";
import { AdminProvidersMasterDetail } from "@/components/admin/admin-providers-master-detail";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface AdminProvidersPageProps {
  searchParams: Promise<{ status?: string; q?: string }>;
}

const TABS: Array<{ status: VerificationStatus; label: string }> = [
  { status: "PENDING", label: "Pending" },
  { status: "VERIFIED", label: "Verified" },
  { status: "REJECTED", label: "Rejected" },
];

async function AdminProvidersContent({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const params = await searchParams;
  const rawStatus = params.status?.toUpperCase();
  const status: VerificationStatus =
    rawStatus === "VERIFIED" || rawStatus === "REJECTED"
      ? rawStatus
      : "PENDING";
  const q = params.q?.trim() ?? "";

  const { items, counts } = await getAdminProviders(status, q);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Provider verification"
        description="Review provider profiles, inspect details, and approve or reject applications."
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const active = tab.status === status;
            return (
              <Link
                key={tab.status}
                href={`/admin/providers?status=${tab.status}${
                  q ? `&q=${encodeURIComponent(q)}` : ""
                }`}
                className={cn(
                  "inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-[var(--dash-ink)] text-white"
                    : "border border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-ink)] hover:border-[var(--dash-border-strong)]"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
                    active
                      ? "bg-white/20 text-white"
                      : "bg-[var(--dash-bg)] text-[var(--dash-ink)]"
                  )}
                >
                  {counts[tab.status]}
                </span>
              </Link>
            );
          })}
        </div>

        <form method="GET" className="flex w-full items-center gap-2 sm:w-auto">
          <input type="hidden" name="status" value={status} />
          <div className="relative flex-1 sm:flex-initial">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dash-muted)]"
              strokeWidth={1.75}
            />
            <Input
              name="q"
              defaultValue={q}
              placeholder="Search name or city..."
              className="w-full rounded-full pl-9 sm:w-56"
            />
          </div>
          <Button type="submit" size="sm" variant="secondary" className="rounded-full">
            Search
          </Button>
        </form>
      </div>

      <AdminProvidersMasterDetail
        key={`${status}-${q}`}
        items={items}
        status={status}
      />
    </div>
  );
}

export default function AdminProvidersPage({
  searchParams,
}: AdminProvidersPageProps) {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="hx-skeleton h-16 w-72 rounded-2xl" />
          <div className="hx-skeleton h-11 w-80 rounded-full" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="hx-skeleton h-24 rounded-[20px]" />
              ))}
            </div>
            <div className="hidden lg:col-span-7 lg:block">
              <div className="hx-skeleton h-96 rounded-[20px]" />
            </div>
          </div>
        </div>
      }
    >
      <AdminProvidersContent searchParams={searchParams} />
    </Suspense>
  );
}
