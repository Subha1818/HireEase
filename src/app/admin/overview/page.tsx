import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Car, Home, MapPin } from "lucide-react";
import { getAdminOverviewStats } from "@/lib/admin";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function AdminStat({
  label,
  value,
  tone = "white",
}: {
  label: string;
  value: string | number;
  tone?: "white" | "taxi" | "sky" | "tram" | "tomato";
}) {
  const bg =
    tone === "taxi"
      ? "bg-lime text-ink"
      : tone === "sky"
      ? "bg-surface text-ink"
      : tone === "tram"
      ? "bg-lime text-ink"
      : tone === "tomato"
      ? "bg-danger-soft text-danger"
      : "bg-white text-ink";

  return (
    <div
      className={`rounded-2xl border border-border p-5 ${bg}`}
    >
      <p className="text-xs font-bold uppercase tracking-wide opacity-85">
        {label}
      </p>
      <p className="mt-2 font-semibold text-3xl font-extrabold">{value}</p>
    </div>
  );
}

async function AdminOverviewContent() {
  const stats = await getAdminOverviewStats();

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <h2 className="font-semibold text-3xl font-extrabold text-ink">
          Platform overview
        </h2>
        <p className="mt-1 text-sm font-medium text-muted-foreground">
          Monitor signups, pending provider verifications, bookings, and
          ratings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AdminStat label="Total users" value={stats.totalUsers} tone="white" />
        <AdminStat label="Providers" value={stats.totalProviders} tone="sky" />
        <AdminStat label="Hirers" value={stats.totalHirers} tone="white" />
        <AdminStat
          label="Pending verifications"
          value={stats.pendingVerifications}
          tone="taxi"
        />
        <AdminStat
          label="Total bookings"
          value={stats.totalBookings}
          tone="white"
        />
        <AdminStat
          label="Completed bookings"
          value={stats.completedBookings}
          tone="tram"
        />
        <AdminStat
          label="Avg platform rating"
          value={
            stats.platformRatingCount > 0
              ? `${stats.platformRatingAvg.toFixed(1)} ★`
              : "N/A"
          }
          tone="sky"
        />
        <AdminStat
          label="Visible reviews"
          value={stats.platformRatingCount}
          tone="white"
        />
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-xl font-extrabold text-ink">
            Newest pending providers
          </h3>
          <Link
            href="/admin/providers?status=PENDING"
            className="text-sm font-bold text-ink underline underline-offset-4 hover:text-danger"
          >
            View all pending
          </Link>
        </div>

        {stats.pendingProviders.length === 0 ? (
          <Card className="p-6 text-sm font-medium text-muted-foreground">
            No pending provider verifications right now.
          </Card>
        ) : (
          <div className="space-y-3">
            {stats.pendingProviders.map((prov) => {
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
                        <span>{prov.experienceYears} yrs exp</span>
                        <span>
                          ₹{prov.rateAmount.toLocaleString("en-IN")}{" "}
                          {RATE_UNIT_LABELS[prov.rateUnit]}
                        </span>
                      </p>
                    </div>
                  </div>

                  <Link href={`/admin/providers/${prov.id}`} className="shrink-0">
                    <Button size="sm">
                      <span>Review</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={2} />
                    </Button>
                  </Link>
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default function AdminOverviewPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <Card className="p-8 text-sm font-medium text-muted-foreground">
            Loading admin overview...
          </Card>
        </div>
      }
    >
      <AdminOverviewContent />
    </Suspense>
  );
}
