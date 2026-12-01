import Link from "next/link";
import { ArrowRight, Briefcase, Car, Clock, Home, MapPin, Star } from "lucide-react";
import type { PublicProvider } from "@/lib/providers";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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
    <article className="hx-card-interactive flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-card text-foreground">
      <div
        className={`flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5 ${
          isDriver
            ? "bg-slate-100 text-slate-700"
            : "bg-tan-100 text-tan-700"
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide">
            {isDriver ? (
              <Car className="h-3.5 w-3.5" strokeWidth={2} />
            ) : (
              <Home className="h-3.5 w-3.5" strokeWidth={2} />
            )}
            {isDriver ? "Driver" : "Maid"}
          </span>
          <VerificationBadge status={provider.verificationStatus} />
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-semibold text-ink">
          <span
            className={`h-2 w-2 rounded-full ${
              provider.isAvailable
                ? "hx-pulse-dot bg-lime-text"
                : "bg-muted-foreground"
            }`}
            aria-hidden="true"
          />
          {provider.isAvailable ? "Available now" : "Paused"}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start gap-3">
          <Avatar
            src={provider.user.image}
            name={provider.user.name}
            size="md"
          />
          <div className="min-w-0 flex-1 space-y-1">
            <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-ink">
              {provider.user.name ?? "Service Provider"}
            </h3>
            <p className="flex items-start gap-1 text-xs font-medium text-muted-foreground">
              <MapPin
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink"
                strokeWidth={1.75}
              />
              <span className="break-words">
                {provider.locality}, {provider.city}
              </span>
            </p>
          </div>
        </div>

        <p className="line-clamp-2 text-sm font-medium text-ink leading-snug">
          {provider.headline}
        </p>

        <div className="mt-auto space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-inset px-3.5 py-2.5">
            <div>
              <span className="text-lg font-bold text-ink">
                ₹{provider.rateAmount.toLocaleString("en-IN")}
              </span>{" "}
              <span className="text-xs font-medium text-muted-foreground">
                {RATE_UNIT_LABELS[provider.rateUnit]}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink">
              <Briefcase className="h-3.5 w-3.5" strokeWidth={1.75} />
              {provider.experienceYears} yrs
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {highlights.map((item) => (
                <Badge key={item} variant="white">
                  {item}
                </Badge>
              ))}
            </div>

            {provider.ratingCount > 0 ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-0.5 text-xs font-semibold text-ink">
                <Star className="h-3 w-3 fill-white text-ink" strokeWidth={2} />
                <span>{provider.ratingAvg.toFixed(1)}</span>
                <span className="text-ink/75">({provider.ratingCount})</span>
              </span>
            ) : (
              <Badge variant="neutral">New</Badge>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border bg-inset px-5 py-3.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <Clock className="h-3.5 w-3.5 text-ink" strokeWidth={1.75} />
          {provider.availableFrom} to {provider.availableTo}
        </span>

        <Link
          href={`/providers/${provider.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline-offset-4 hover:text-lime-text hover:underline"
        >
          <span>View profile</span>
          <ArrowRight className="hx-arrow-slide h-4 w-4" strokeWidth={1.75} />
        </Link>
      </div>
    </article>
  );
}
