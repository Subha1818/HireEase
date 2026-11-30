const steps = [
  {
    number: "01",
    title: "Sign in with Google",
    description:
      "Pick whether you want to hire help for your home or offer your services as a driver or maid.",
  },
  {
    number: "02",
    title: "Set up or browse local profiles",
    description:
      "Providers list their rates, locality, languages, and timings. Families see clear profiles without middlemen.",
  },
  {
    number: "03",
    title: "Agree on timings and hire",
    description:
      "Review experience and verification status, then connect directly to start your daily schedule.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-border bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            How it works
          </h2>
          <p className="text-base font-medium text-muted-foreground">
            Three straightforward steps from signing in to your first booking.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6"
            >
              <span className="inline-flex h-10 w-12 items-center justify-center rounded-full bg-lime text-sm font-bold text-ink">
                {step.number}
              </span>

              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm font-medium leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
