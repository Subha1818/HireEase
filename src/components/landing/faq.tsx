import { FadeUp } from "@/components/motion/fade-up";
import { Accordion, type AccordionItemData } from "@/components/ui/accordion";

const faqItems: AccordionItemData[] = [
  {
    id: "verified",
    question: "How are providers verified?",
    answer:
      "An admin reviews each provider profile before it is listed publicly on HireEase.",
  },
  {
    id: "phone",
    question: "When do I get a provider's phone number?",
    answer:
      "Phone numbers and your full service address are shared only after the provider accepts your request.",
  },
  {
    id: "cancel",
    question: "Can I cancel a request?",
    answer:
      "Yes. As a hirer, you can cancel a pending request at any time. After a request is accepted, either side can cancel.",
  },
  {
    id: "rates",
    question: "How are rates decided?",
    answer:
      "Providers set their expected rate per hour, day, or month. You agree on the final details with them directly; HireEase does not process payments yet.",
  },
  {
    id: "cities",
    question: "Which cities are covered?",
    answer:
      "Providers list their own city and locality. Use the city filter on the Find Providers page to see who is available near you.",
  },
  {
    id: "become-provider",
    question: "How do I become a provider?",
    answer:
      'Sign in with Google, choose "I want to work", and fill in your service details, schedule, and expected rate.',
  },
];

export function Faq() {
  return (
    <section className="bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <FadeUp>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-4">
              <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Common questions
              </h2>
              <p className="text-base font-medium text-muted-foreground">
                Straight answers about how HireEase works today.
              </p>
            </div>

            <div className="lg:col-span-8">
              <Accordion items={faqItems} />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
