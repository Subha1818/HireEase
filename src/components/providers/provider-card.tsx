import Link from "next/link";
import { ArrowRight, Clock, MapPin, Star } from "lucide-react";
import type { PublicProvider } from "@/lib/providers";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { VerificationBadge } from "@/components/providers/verification-badge";
import { Avatar } from "@/components/ui/avatar";

interface ProviderCardProps {
  provider: PublicProvider;
}

export function ProviderCard({ provider }: ProviderCardProps) {
  const isDriver = provider.type === "DRIVER";
  const allSkills = isDriver
    ? [...provider.vehicleTypes, ...provider.transmission]
    : provider.services;
  const visibleSkills = allSkills.slice(0, 3);
  const extraCount = Math.max(0, allSkills.length - 3);

  return (
    <article className="hx-card-interactive flex h-full flex-col rounded-[14px] border border-border bg-card text-foreground">
      <div className="flex flex-1 flex-col gap-3.5 p-5">
        {/* Row 1: Avatar, name, locality, rating */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <Avatar
              src={provider.user.image}
              name={provider.user.name}
              size="md"
            />
            <div className="min-w-0">
              <h2 className="truncate text-[15px] leading-[22px] font-semibold text-ink">
                {provider.user.name ?? "Service Provider"}
              </h2>
              <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-text-secondary">
                <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                <span className="truncate">
                  {provider.locality}, {provider.city}
                </span>
              </p>
            </div>
          </div>

          {provider.ratingCount > 0 ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-inset px-2 py-0.5 text-xs font-medium text-ink tabular-nums">
              <Star className="h-3 w-3 fill-ink text-ink" strokeWidth={1.75} />
              <span>{provider.ratingAvg.toFixed(1)}</span>
            </span>
          ) : (
            <span className="shrink-0 rounded-full border border-border bg-inset px-2 py-0.5 text-xs font-medium text-text-secondary">
              New
            </span>
          )}
        </div>

        {/* Row 2: Headline (clamped to 2 lines) */}
        <p className="line-clamp-2 text-sm leading-[22px] text-text-secondary">
          {provider.headline}
        </p>

        {/* Row 3: Rate & experience inline + small type dot + Verified */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-semibold text-ink tabular-nums">
              ₹{provider.rateAmount.toLocaleString("en-IN")}
            </span>
            <span className="text-text-secondary">
              {RATE_UNIT_LABELS[provider.rateUnit]} · {provider.experienceYears} yrs
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-medium text-text-secondary">
              <span
                className={`h-2 w-2 rounded-full ${
                  isDriver ? "bg-category-driver" : "bg-category-maid"
                }`}
                aria-hidden="true"
              />
              <span>{isDriver ? "Driver" : "Maid"}</span>
            </span>
            {provider.verificationStatus === "VERIFIED" && (
              <VerificationBadge status={provider.verificationStatus} />
            )}
          </div>
        </div>

        {/* Row 4: At most 3 skill chips + "+n" */}
        {visibleSkills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {visibleSkills.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-inset px-2.5 py-0.5 text-xs font-medium text-ink"
              >
                {item}
              </span>
            ))}
            {extraCount > 0 && (
              <span className="rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-medium text-text-secondary">
                +{extraCount}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer pinned to bottom */}
      <div className="mt-auto flex items-center justify-between border-t border-border px-5 py-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary">
          <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>
            {provider.availableFrom} – {provider.availableTo}
          </span>
        </span>

        <Link
          href={`/providers/${provider.id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-lime-text"
        >
          <span>View profile</span>
          <ArrowRight className="hx-arrow-slide h-3.5 w-3.5" strokeWidth={2} />
        </Link>
      </div>
    </article>
  );
}
