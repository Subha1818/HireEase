import Link from "next/link";
import { ArrowRight, Car, Clock, Home, MapPin, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5 text-sm text-foreground-secondary">
            <span
              className="h-2 w-2 rounded-full bg-teal"
              aria-hidden="true"
            />
            <span>Neighborhood drivers and domestic help</span>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
            Find trusted drivers and maids, effortlessly
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-foreground-secondary sm:text-lg">
            Connect with reliable personal drivers and home helpers in your
            city. Simple schedules, clear profiles, and direct coordination for
            your household.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <Link href="/login">
              <Button size="lg" className="w-full sm:w-auto">
                <span>Hire Someone</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Become a Provider
              </Button>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-[0_8px_30px_rgba(31,41,55,0.06)] sm:p-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Household schedule
                </p>
                <p className="text-xs text-foreground-muted">
                  Indiranagar, Bengaluru
                </p>
              </div>
              <Badge variant="yellow">2 active</Badge>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-start justify-between gap-4 rounded-xl border border-border bg-background p-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-[#C94426]">
                    <Car className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-foreground">
                      Ramesh Nair
                    </p>
                    <p className="text-xs text-foreground-secondary">
                      Personal Driver · Automatic &amp; Manual
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-foreground-muted tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                        08:30 – 19:00
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                        1.4 km away
                      </span>
                    </div>
                  </div>
                </div>
                <Badge variant="teal" className="shrink-0">
                  <ShieldCheck className="h-3 w-3" strokeWidth={1.5} />
                  Verified
                </Badge>
              </div>

              <div className="flex items-start justify-between gap-4 rounded-xl border border-border bg-background p-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-[#0D7C70]">
                    <Home className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-foreground">
                      Kavita Devi
                    </p>
                    <p className="text-xs text-foreground-secondary">
                      Home Maid · Cleaning &amp; Cooking
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-foreground-muted tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                        07:00 – 11:00
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                        0.8 km away
                      </span>
                    </div>
                  </div>
                </div>
                <Badge variant="teal" className="shrink-0">
                  <ShieldCheck className="h-3 w-3" strokeWidth={1.5} />
                  Verified
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
