import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";
import { Button } from "@/components/ui/button";

export function ProviderCta() {
  return (
    <section className="border-b border-white/15 bg-ink text-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl font-extrabold text-lime sm:text-4xl lg:text-5xl">
                Work on your own schedule.
              </h2>
              <p className="text-base font-medium leading-relaxed text-white/80 sm:text-lg">
                Create a profile, set your hours and rate, and get requests from
                families nearby.
              </p>
            </div>

            <Link href="/login" className="shrink-0">
              <Button variant="accent" size="lg">
                <span>Become a provider</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Button>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
