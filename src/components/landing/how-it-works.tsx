const steps = [
  {
    number: "01",
    title: "Sign in with Google",
    description:
      "Pick whether you want to hire help for your home or offer your services as a driver or maid.",
    accent: "bg-taxi",
    offset: "lg:ml-0",
  },
  {
    number: "02",
    title: "Set up or browse local profiles",
    description:
      "Providers list their rates, locality, languages, and timings. Families see clear profiles without middlemen.",
    accent: "bg-tomato text-white",
    offset: "lg:ml-20",
  },
  {
    number: "03",
    title: "Agree on timings and hire",
    description:
      "Review experience and verification status, then connect directly to start your daily schedule.",
    accent: "bg-tram text-white",
    offset: "lg:ml-40",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b-2 border-ink bg-sky">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            How it works
          </h2>
          <p className="text-base font-medium text-ink/85">
            Three straightforward steps from signing in to your first booking.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-5">
          {steps.map((step) => (
            <div
              key={step.number}
              className={`flex max-w-3xl flex-col gap-4 rounded-[14px] border-2 border-ink bg-white p-6 shadow-[4px_4px_0_0_#1A1A1A] sm:flex-row sm:items-center sm:gap-6 ${step.offset}`}
            >
              <div
                className={`flex h-16 w-20 shrink-0 items-center justify-center rounded-[10px] border-2 border-ink font-heading text-4xl font-extrabold shadow-[2px_2px_0_0_#1A1A1A] ${step.accent}`}
              >
                {step.number}
              </div>

              <div className="space-y-1">
                <h3 className="font-heading text-xl font-bold text-ink">
                  {step.title}
                </h3>
                <p className="text-sm font-medium leading-relaxed text-ink-muted sm:text-base">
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
