"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "motion/react";
import { DRIVER_HREF, MAID_HREF } from "@/config/hero";
import { FadeUp } from "@/components/motion/fade-up";
import { Button } from "@/components/ui/button";

interface ServicesProps {
  driversCount: number;
  maidsCount: number;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Services({ driversCount, maidsCount }: ServicesProps) {
  return (
    <section
      id="services"
      className="relative rounded-t-[40px] border-b border-border bg-background shadow-[0_-20px_60px_rgba(15,20,0,0.25)]"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <FadeUp>
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Two ways to hire
            </h2>
            <p className="text-base font-medium text-muted-foreground">
              Focused categories for daily driving and household help across
              Indian cities.
            </p>
          </div>
        </FadeUp>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Drivers: black block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="flex flex-col justify-between rounded-2xl bg-ink p-8 text-white sm:p-10 lg:col-span-7"
          >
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
          </motion.div>

          {/* Maids: lime block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
            className="flex flex-col justify-between rounded-2xl bg-lime p-8 text-ink sm:p-10 lg:col-span-5"
          >
            <div className="space-y-4">
              {maidsCount > 0 && (
                <span className="inline-block rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
                  {maidsCount} verified {maidsCount === 1 ? "maid" : "maids"}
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
                <Button variant="landingCta" size="lg">
                  <span>Find maids</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
