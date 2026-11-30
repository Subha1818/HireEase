import Link from "next/link";
import { ArrowRight, Car, Clock, Home, MapPin, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="border-b-2 border-ink bg-paper">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h1 className="font-heading text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
              Hire trusted{" "}
              <span className="inline-block -rotate-1 rounded-[8px] border-2 border-ink bg-taxi px-2.5 py-0.5 shadow-[3px_3px_0_0_#1A1A1A]">
                drivers &amp; maids
              </span>{" "}
              for your home
            </h1>

            <p className="max-w-xl text-base font-medium leading-relaxed text-ink-muted sm:text-lg">
              Find dependable daily drivers and domestic helpers in your
              neighbourhood. Clear monthly or daily rates, real shift timings,
              and direct phone contact.
            </p>

            <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
              <Link href="/providers">
                <Button size="lg" className="w-full sm:w-auto">
                  <span>Hire Someone</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Become a Provider
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg space-y-5 py-2">
              {/* Ticket 1: Driver */}
              <div className="relative -rotate-1 rounded-[14px] border-2 border-ink bg-white p-5 shadow-[5px_5px_0_0_#1A1A1A]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border-2 border-ink bg-tomato text-white">
                      <Car className="h-5 w-5" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="font-heading text-lg font-bold text-ink">
                        Ramesh Nair
                      </p>
                      <p className="text-xs font-semibold text-ink-muted">
                        Personal Driver · Manual &amp; Automatic
                      </p>
                    </div>
                  </div>
                  <Badge variant="tram" className="rotate-2">
                    <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
                    Verified
                  </Badge>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink/30 pt-3.5 text-xs font-semibold text-ink">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
                    Indiranagar, Bengaluru
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" strokeWidth={2} />
                    08:00 to 19:30
                  </span>
                  <span className="rounded-[6px] border-2 border-ink bg-sky px-2 py-0.5 font-bold">
                    ₹22,000 / mo
                  </span>
                </div>
              </div>

              {/* Ticket 2: Maid */}
              <div className="relative translate-x-2 rotate-1 rounded-[14px] border-2 border-ink bg-white p-5 shadow-[5px_5px_0_0_#1A1A1A] sm:translate-x-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border-2 border-ink bg-sky text-ink">
                      <Home className="h-5 w-5" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="font-heading text-lg font-bold text-ink">
                        Kavita Devi
                      </p>
                      <p className="text-xs font-semibold text-ink-muted">
                        Home Maid · Cooking &amp; Cleaning
                      </p>
                    </div>
                  </div>
                  <Badge variant="taxi" className="-rotate-2">
                    Available today
                  </Badge>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink/30 pt-3.5 text-xs font-semibold text-ink">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
                    Koramangala, Bengaluru
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" strokeWidth={2} />
                    06:30 to 11:30
                  </span>
                  <span className="rounded-[6px] border-2 border-ink bg-paper px-2 py-0.5 font-bold">
                    ₹12,000 / mo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
