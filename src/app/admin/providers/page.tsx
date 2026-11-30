import { Suspense } from "react";
import Link from "next/link";
import type { VerificationStatus } from "@prisma/client";
import { ArrowRight, Car, Home, MapPin, Search } from "lucide-react";
import { getAdminProviders } from "@/lib/admin";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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

function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(d));
}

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
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const active = tab.status === status;
            return (
              <Link
                key={tab.status}
                href={`/admin/providers?status=${tab.status}${
                  q ? `&q=${encodeURIComponent(q)}` : ""
                }`}
                className={cn(
                  "inline-flex items-center gap-2 rounded-2xl border border-border px-4 py-2 text-sm font-bold transition-colors",
                  active
                    ? "bg-lime text-ink"
                    : "bg-white text-ink hover:bg-surface"
                )}
              >
                <span>{tab.label}</span>
                <span className="rounded-full border border-border bg-surface px-1.5 py-0.5 text-xs font-bold">
                  {counts[tab.status]}
                </span>
              </Link>
            );
          })}
        </div>

        <form method="GET" className="flex items-center gap-2">
          <input type="hidden" name="status" value={status} />
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink"
              strokeWidth={2}
            />
            <Input
              name="q"
              defaultValue={q}
              placeholder="Search name or city..."
              className="w-56 pl-9"
            />
          </div>
          <Button type="submit" size="sm" variant="secondary">
            Search
          </Button>
        </form>
      </div>

      {items.length === 0 ? (
        <Card className="p-8 text-center text-sm font-medium text-muted-foreground">
          No {status.toLowerCase()} providers match your filter.
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((prov) => {
            const isDriver = prov.type === "DRIVER";
            return (
              <Card
                key={prov.id}
                className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <Avatar
                    src={prov.user.image}
                    name={prov.user.name}
                    size="md"
                  />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-base font-bold text-ink">
                        {prov.user.name ?? prov.user.email}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-xs font-bold ${
                          isDriver ? "bg-danger-soft text-danger" : "bg-surface text-ink"
                        }`}
                      >
                        {isDriver ? (
                          <Car className="h-3 w-3" strokeWidth={2} />
                        ) : (
                          <Home className="h-3 w-3" strokeWidth={2} />
                        )}
                        {isDriver ? "Driver" : "Maid"}
                      </span>
                    </div>

                    <p className="flex flex-wrap items-center gap-3 text-xs font-semibold text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-ink" strokeWidth={2} />
                        {prov.locality}, {prov.city}
                      </span>
                      <span>{prov.experienceYears} yrs</span>
                      <span>
                        ₹{prov.rateAmount.toLocaleString("en-IN")}{" "}
                        {RATE_UNIT_LABELS[prov.rateUnit]}
                      </span>
                      <span>Submitted {formatDate(prov.createdAt)}</span>
                    </p>
                  </div>
                </div>

                <Link href={`/admin/providers/${prov.id}`} className="shrink-0">
                  <Button size="sm">
                    <span>Open profile</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </Button>
                </Link>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function AdminProvidersPage({
  searchParams,
}: AdminProvidersPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <Card className="p-8 text-sm font-medium text-muted-foreground">
            Loading providers...
          </Card>
        </div>
      }
    >
      <AdminProvidersContent searchParams={searchParams} />
    </Suspense>
  );
}
