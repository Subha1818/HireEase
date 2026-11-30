import { Car, Check, Home } from "lucide-react";

export function Services() {
  return (
    <section id="services" className="border-b border-border bg-surface">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Two services, done properly
          </h2>
          <p className="text-base font-medium text-muted-foreground">
            Hire for your daily commute or your home routine without sifting
            through unrelated listings.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-background p-7 text-foreground lg:col-span-7 sm:p-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-1.5 text-xs font-semibold text-ink">
                <Car className="h-4 w-4" strokeWidth={1.75} />
                <span>Personal Drivers</span>
              </div>

              <h3 className="text-2xl font-semibold sm:text-3xl">
                Daily office runs, school drops, and weekend highway trips
              </h3>

              <p className="max-w-xl text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
                Browse drivers who know your city roads, drive both manual and
                automatic cars, and fit your family timings.
              </p>
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm font-medium">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-lime-text" strokeWidth={2} />
                <span>Hourly, full-day, or monthly hiring</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-lime-text" strokeWidth={2} />
                <span>Hatchback, Sedan, SUV, and MUV experience</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-lime-text" strokeWidth={2} />
                <span>Direct phone coordination once matched</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-background p-7 text-foreground lg:col-span-5 sm:p-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white">
                <Home className="h-4 w-4" strokeWidth={1.75} />
                <span>Home Maids</span>
              </div>

              <h3 className="text-2xl font-semibold sm:text-3xl">
                Cooking, cleaning, and steady home care
              </h3>

              <p className="text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
                Find helpers for morning kitchen prep, housekeeping, laundry,
                babysitting, or elder care in your locality.
              </p>
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm font-medium">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-lime-text" strokeWidth={2} />
                <span>Morning, evening, or live-in options</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-lime-text" strokeWidth={2} />
                <span>Clear language and locality details</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
