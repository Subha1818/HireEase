import Link from "next/link";
import { ArrowRight, Briefcase, Car, Clock, Home, MapPin, Star } from "lucide-react";
import type { PublicProvider } from "@/lib/providers";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { VerificationBadge } from "@/components/providers/verification-badge";

interface ProviderCardProps {
  provider: PublicProvider;
}

export function ProviderCard({ provider }: ProviderCardProps) {
  const isDriver = provider.type === "DRIVER";
  const highlights = isDriver
    ? [...provider.vehicleTypes.slice(0, 2), ...provider.transmission.slice(0, 1)]
    : provider.services.slice(0, 3);

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:">
      <div
        className={`flex items-center justify-between border-b border-border px-4 py-2.5 ${
          isDriver ? "bg-ink text-white" : "bg-surface text-ink"
        }`}
      >
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide">
          {isDriver ? (
            <Car className="h-3.5 w-3.5" strokeWidth={2} />
          ) : (
            <Home className="h-3.5 w-3.5" strokeWidth={2} />
          )}
          {isDriver ? "Driver" : "Maid"}
        </span>

        <span className="rounded-full border border-border bg-white px-2 py-0.5 text-xs font-bold text-ink">
          {provider.isAvailable ? "Available now" : "Paused"}
        </span>
      </div>

      <CardHeader className="gap-3 pb-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <Avatar
              src={provider.user.image}
              name={provider.user.name}
              size="md"
            />
            <div className="min-w-0">
              <h3 className="truncate font-semibold text-lg font-bold text-ink">
                {provider.user.name ?? "Service Provider"}
              </h3>
              <p className="flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-ink" strokeWidth={2} />
                <span className="truncate">
                  {provider.locality}, {provider.city}
                </span>
              </p>
            </div>
          </div>

          <VerificationBadge status={provider.verificationStatus} />
        </div>

        <p className="line-clamp-2 text-sm font-semibold text-ink leading-snug">
          {provider.headline}
        </p>
      </CardHeader>

      <CardContent className="flex-1 space-y-3 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-surface px-3 py-2.5">
          <div>
            <span className="font-semibold text-lg font-extrabold text-ink">
              ₹{provider.rateAmount.toLocaleString("en-IN")}
            </span>{" "}
            <span className="text-xs font-semibold text-muted-foreground">
              {RATE_UNIT_LABELS[provider.rateUnit]}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-ink">
            <Briefcase className="h-3.5 w-3.5" strokeWidth={2} />
            {provider.experienceYears} yrs
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {highlights.map((item) => (
              <Badge key={item} variant="white" className="rotate-0 shadow-none">
                {item}
              </Badge>
            ))}
          </div>

          {provider.ratingCount > 0 ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-lime px-2 py-0.5 text-xs font-bold text-ink">
              <Star className="h-3 w-3 fill-white text-ink" strokeWidth={2} />
              <span>{provider.ratingAvg.toFixed(1)}</span>
              <span className="text-ink/75">({provider.ratingCount})</span>
            </span>
          ) : (
            <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-xs font-bold text-ink">
              New
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t border-border bg-surface pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
          <Clock className="h-3.5 w-3.5 text-ink" strokeWidth={2} />
          {provider.availableFrom} to {provider.availableTo}
        </span>

        <Link
          href={`/providers/${provider.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-ink underline underline-offset-4 hover:text-danger"
        >
          <span>View profile</span>
          <ArrowRight className="h-4 w-4" strokeWidth={2} />
        </Link>
      </CardFooter>
    </Card>
  );
}
