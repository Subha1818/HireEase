import { Car, Check, Home } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const services = [
  {
    title: "Drivers",
    description:
      "Experienced personal drivers for daily office commutes, school drops, and weekend errands.",
    icon: Car,
    iconBg: "bg-secondary-soft text-[#C94426]",
    accentBar: "bg-secondary",
    points: [
      "Full-time, part-time, and shift-based availability",
      "Familiar with city routes and highway driving",
      "Direct phone coordination once matched",
    ],
  },
  {
    title: "Maids",
    description:
      "Dependable domestic helpers for daily housekeeping, kitchen prep, and laundry care.",
    icon: Home,
    iconBg: "bg-teal-soft text-[#0D7C70]",
    accentBar: "bg-teal",
    points: [
      "Morning, evening, or full-day household support",
      "Clear task preferences and neighborhood proximity",
      "Consistent schedules built around your home",
    ],
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="max-w-2xl space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Services built for everyday homes
        </h2>
        <p className="text-base text-foreground-secondary">
          Two focused categories so you can find the right person without
          sifting through clutter.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Card key={service.title} className="overflow-hidden">
              <div className={`h-1.5 w-full ${service.accentBar}`} />
              <CardHeader className="space-y-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${service.iconBg}`}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <div className="space-y-1.5">
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-sm sm:text-base">
                    {service.description}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2.5 border-t border-border pt-4">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-foreground-secondary"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        strokeWidth={1.5}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
