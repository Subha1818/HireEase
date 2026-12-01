import { Reveal } from "@/components/landing/reveal";

const steps = [
  {
    number: "01",
    title: "Search and filter",
    description:
      "Find people by city, rate, languages, availability, and rating.",
    offset: "lg:ml-0",
  },
  {
    number: "02",
    title: "Send a request",
    description:
      "Choose dates, shift, and address. The provider sees only your area at first.",
    offset: "lg:ml-16",
  },
  {
    number: "03",
    title: "Connect after they accept",
    description:
      "Phone numbers and full address are shared only once the provider accepts. After the work, mark it completed and leave a review.",
    offset: "lg:ml-32",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-border bg-surface">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              How it works
            </h2>
            <p className="text-base font-medium text-muted-foreground">
              From finding someone nearby to completing your first booking.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-5">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`flex max-w-3xl flex-col gap-4 rounded-2xl border border-border bg-background p-6 sm:flex-row sm:items-center sm:gap-7 sm:p-7 ${step.offset}`}
              >
                <span className="font-display text-4xl font-extrabold text-lime-text sm:text-5xl">
                  {step.number}
                </span>

                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
