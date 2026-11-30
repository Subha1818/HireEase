import { Search, ShieldCheck, UserPlus } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Sign up",
    description:
      "Continue with Google and choose whether you want to hire help or offer your services.",
    icon: UserPlus,
    chipClass: "bg-primary/10 text-primary",
  },
  {
    number: "02",
    title: "Find or get found",
    description:
      "Browse verified drivers and maids in your city, or publish your availability for nearby families.",
    icon: Search,
    chipClass: "bg-secondary-soft text-[#C94426]",
  },
  {
    number: "03",
    title: "Hire with confidence",
    description:
      "Review clear details, agree on shift timings, and coordinate directly with peace of mind.",
    icon: ShieldCheck,
    chipClass: "bg-teal-soft text-[#0D7C70]",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-border bg-surface"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            How it works
          </h2>
          <p className="text-base text-foreground-secondary">
            Three straightforward steps from sign-in to your first booking.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-6"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${step.chipClass}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-sm font-medium text-foreground-muted tabular-nums">
                    {step.number}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground-secondary">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
