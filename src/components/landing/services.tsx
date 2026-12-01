import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { DRIVER_HREF, MAID_HREF } from "@/config/hero";
import { Reveal } from "@/components/landing/reveal";
import { Button } from "@/components/ui/button";

interface ServicesProps {
  driversCount: number;
  maidsCount: number;
}

export function Services({ driversCount, maidsCount }: ServicesProps) {
  return (
    <section id="services" className="border-b border-border bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Two ways to hire
            </h2>
            <p className="text-base font-medium text-muted-foreground">
              Focused categories for daily driving and household help across
              Indian cities.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Drivers: black block */}
            <div className="flex flex-col justify-between rounded-2xl bg-ink p-8 text-white lg:col-span-7 sm:p-10">
              <div className="space-y-4">
                {driversCount > 0 && (
                  <span className="inline-block rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">
                    {driversCount} verified{" "}
                    {driversCount === 1 ? "driver" : "drivers"}
                  </span>
                )}

                <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Personal drivers
                </h3>

                <p className="max-w-lg text-sm font-medium leading-relaxed text-white/80 sm:text-base">
                  Experienced drivers for your own car, matched to your shift
                  hours and transmission preference.
                </p>

                <ul className="space-y-2.5 pt-2 text-sm font-medium text-white/95">
                  <li className="flex items-center gap-2.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-lime"
                      strokeWidth={2}
                    />
                    <span>Daily office commute</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-lime"
                      strokeWidth={2}
                    />
                    <span>School and airport runs</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-lime"
                      strokeWidth={2}
                    />
                    <span>Weekend and outstation trips</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <Link href={DRIVER_HREF}>
                  <Button variant="accent" size="lg">
                    <span>Find drivers</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Maids: lime block */}
            <div className="flex flex-col justify-between rounded-2xl bg-lime p-8 text-ink lg:col-span-5 sm:p-10">
              <div className="space-y-4">
                {maidsCount > 0 && (
                  <span className="inline-block rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
                    {maidsCount} verified{" "}
                    {maidsCount === 1 ? "maid" : "maids"}
                  </span>
                )}

                <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  Home maids
                </h3>

                <p className="text-sm font-medium leading-relaxed text-ink/85 sm:text-base">
                  Dependable domestic helpers for morning visits, full-day
                  support, or live-in care.
                </p>

                <ul className="space-y-2.5 pt-2 text-sm font-semibold text-ink">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
                    <span>Cleaning and cooking</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
                    <span>Elder care and live-in help</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
                    <span>Childcare and laundry</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <Link href={MAID_HREF}>
                  <Button variant="default" size="lg">
                    <span>Find maids</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
