import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PublicProvider } from "@/lib/providers";
import { CountUp } from "@/components/motion/count-up";
import { FadeUp } from "@/components/motion/fade-up";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { ProviderCard } from "@/components/providers/provider-card";
import { Button } from "@/components/ui/button";

interface TopRatedProps {
  providers: PublicProvider[];
  totalVerifiedCount: number;
  citiesCount: number;
  completedBookingsCount: number;
}

export function TopRated({
  providers,
  totalVerifiedCount,
  citiesCount,
  completedBookingsCount,
}: TopRatedProps) {
  if (totalVerifiedCount < 3 || providers.length === 0) {
    return null;
  }

  const stats = [
    { label: "Verified providers", value: totalVerifiedCount },
    { label: "Cities covered", value: citiesCount },
    { label: "Completed bookings", value: completedBookingsCount },
  ].filter((s) => s.value > 0);

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <FadeUp>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Top-rated on HireEase
              </h2>
              <p className="text-base font-medium text-muted-foreground">
                Verified drivers and maids reviewed by families after completed
                bookings.
              </p>
            </div>

            <Link href="/providers" className="shrink-0">
              <Button variant="secondary" size="sm">
                <span>See all providers</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Button>
            </Link>
          </div>
        </FadeUp>

        <Stagger className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3">
          {providers.map((provider, idx) => (
            <StaggerItem
              key={provider.id}
              index={idx}
              className="w-[82vw] max-w-sm shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <ProviderCard provider={provider} />
            </StaggerItem>
          ))}
        </Stagger>

        {stats.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2.5">
                <span className="font-display text-2xl font-extrabold text-foreground">
                  <CountUp value={stat.value} />
                </span>
                <span className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
