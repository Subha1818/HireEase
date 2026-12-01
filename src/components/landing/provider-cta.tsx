"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { FadeUp } from "@/components/motion/fade-up";
import { Button } from "@/components/ui/button";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function ProviderCta() {
  return (
    <section className="border-b border-white/15 bg-ink text-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <motion.h2
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="font-display text-3xl font-extrabold text-lime sm:text-4xl lg:text-5xl"
            >
              Work on your own schedule.
            </motion.h2>
            <FadeUp delay={0.08}>
              <p className="text-base font-medium leading-relaxed text-white/80 sm:text-lg">
                Create a profile, set your hours and rate, and get requests from
                families nearby.
              </p>
            </FadeUp>
          </div>

          <FadeUp delay={0.14} className="shrink-0">
            <Link href="/login">
              <Button variant="accent" size="lg">
                <span>Become a provider</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Button>
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
