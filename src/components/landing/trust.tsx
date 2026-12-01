import { Reveal } from "@/components/landing/reveal";

const trustPoints = [
  "Providers appear publicly only after an admin approves their profile.",
  "Phone and address stay private until the provider accepts your request.",
  "Ratings come only from completed bookings.",
  "Rates are shown on every profile before you ask.",
];

export function Trust() {
  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Built so you know who is coming home
              </h2>
              <p className="text-lg font-semibold leading-snug text-foreground">
                Every profile is checked before it goes live, and personal
                contact stays locked until both sides agree.
              </p>
            </div>

            <div className="divide-y divide-border border-y border-border lg:col-span-7">
              {trustPoints.map((point, index) => (
                <div
                  key={point}
                  className="flex items-baseline gap-5 py-5"
                >
                  <span className="font-display text-sm font-bold text-lime-text">
                    0{index + 1}
                  </span>
                  <p className="text-base font-medium leading-relaxed text-foreground">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
