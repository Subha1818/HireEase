import { Car, Check, Home } from "lucide-react";

export function Services() {
  return (
    <section id="services" className="border-b-2 border-ink bg-taxi">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Two services, done properly
          </h2>
          <p className="text-base font-medium text-ink/85">
            Hire for your daily commute or your home routine without sifting
            through unrelated listings.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Larger block: Drivers (Tomato) */}
          <div className="flex flex-col justify-between rounded-[14px] border-2 border-ink bg-tomato p-7 text-white shadow-[5px_5px_0_0_#1A1A1A] lg:col-span-7 sm:p-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-[8px] border-2 border-ink bg-white px-3 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0_0_#1A1A1A]">
                <Car className="h-4 w-4" strokeWidth={2} />
                <span>Personal Drivers</span>
              </div>

              <h3 className="font-heading text-2xl font-extrabold sm:text-3xl">
                Daily office runs, school drops, and weekend highway trips
              </h3>

              <p className="max-w-xl text-sm font-medium leading-relaxed text-white/95 sm:text-base">
                Browse drivers who know your city roads, drive both manual and
                automatic cars, and fit your family timings.
              </p>
            </div>

            <ul className="mt-6 space-y-2.5 border-t-2 border-ink/25 pt-5 text-sm font-semibold">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                <span>Hourly, full-day, or monthly hiring</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                <span>Hatchback, Sedan, SUV, and MUV experience</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                <span>Direct phone coordination once matched</span>
              </li>
            </ul>
          </div>

          {/* Smaller block: Maids (Sky) */}
          <div className="flex flex-col justify-between rounded-[14px] border-2 border-ink bg-sky p-7 text-ink shadow-[5px_5px_0_0_#1A1A1A] lg:col-span-5 sm:p-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-[8px] border-2 border-ink bg-white px-3 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0_0_#1A1A1A]">
                <Home className="h-4 w-4" strokeWidth={2} />
                <span>Home Maids</span>
              </div>

              <h3 className="font-heading text-2xl font-extrabold sm:text-3xl">
                Cooking, cleaning, and steady home care
              </h3>

              <p className="text-sm font-medium leading-relaxed text-ink/85 sm:text-base">
                Find helpers for morning kitchen prep, housekeeping, laundry,
                babysitting, or elder care in your locality.
              </p>
            </div>

            <ul className="mt-6 space-y-2.5 border-t-2 border-ink/20 pt-5 text-sm font-semibold">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                <span>Morning, evening, or live-in options</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                <span>Clear language and locality details</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
