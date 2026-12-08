"use client";

import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import type { PublicProvider } from "@/lib/providers";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface DashboardProviderCardProps {
  provider: PublicProvider;
}

export function DashboardProviderCard({ provider }: DashboardProviderCardProps) {
  const router = useRouter();
  const isDriver = provider.type === "DRIVER";
  const allSkills = isDriver
    ? [...provider.transmission, ...provider.vehicleTypes]
    : provider.services;
  const visibleSkills = allSkills.slice(0, 3);
  const profileHref = `/providers/${provider.id}`;
  const requestHref = `/providers/${provider.id}/request`;
  const unitLabel = RATE_UNIT_LABELS[provider.rateUnit].replace("per ", "/ ");

  return (
    <article
      role="link"
      tabIndex={0}
      onClick={() => router.push(profileHref)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          router.push(profileHref);
        }
      }}
      className="flex h-full flex-col justify-between rounded-[var(--dash-radius-card,24px)] border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] p-5 transition-colors duration-150 hover:border-[var(--dash-border-strong,var(--border-strong))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink,var(--ink))] sm:p-6 cursor-pointer"
    >
      <div className="space-y-5">
        {/* Top row: 64px avatar + green online dot, Name, Locality+City, Verified, Rating/New */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-4">
            <Avatar
              src={provider.user.image}
              name={provider.user.name}
              size="xl"
              onlineDot={provider.isAvailable}
            />

            <div className="min-w-0 space-y-1">
              <h2 className="text-lg leading-snug font-bold text-[var(--dash-ink,var(--ink))]">
                {provider.user.name ?? "Service Provider"}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--dash-muted,var(--text-secondary))]">
                {provider.locality}, {provider.city}
              </p>
              {provider.verificationStatus === "VERIFIED" && (
                <span className="inline-flex items-center rounded-full bg-[var(--dash-success-bg,var(--status-accepted-bg))] px-2.5 py-0.5 text-xs font-semibold text-[var(--dash-success-text,var(--status-accepted))]">
                  Verified
                </span>
              )}
            </div>
          </div>

          {provider.ratingCount > 0 && provider.ratingAvg >= 3.5 ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--dash-bg,var(--canvas))] px-3 py-1 text-xs font-semibold text-[var(--dash-ink,var(--ink))] tabular-nums">
              <Star
                className="h-3.5 w-3.5 fill-[var(--dash-ink,var(--ink))] text-[var(--dash-ink,var(--ink))]"
                strokeWidth={1.5}
              />
              <span>{provider.ratingAvg.toFixed(1)}</span>
            </span>
          ) : (
            <span className="shrink-0 rounded-full bg-[var(--dash-bg,var(--canvas))] px-3 py-1 text-xs font-semibold text-[var(--dash-ink,var(--ink))]">
              New
            </span>
          )}
        </div>

        {/* Price in display font + "/ month · 12 yrs" */}
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-display text-[30px] leading-none font-extrabold tracking-[-0.03em] text-[var(--dash-ink,var(--ink))] tabular-nums">
            ₹{provider.rateAmount.toLocaleString("en-IN")}
          </span>
          <span className="text-sm font-medium text-[var(--dash-muted,var(--text-secondary))]">
            {unitLabel} · {provider.experienceYears} yrs
          </span>
        </div>

        {/* 3 skill chips */}
        {visibleSkills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {visibleSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] px-3.5 py-1.5 text-[13px] font-medium text-[var(--dash-ink,var(--ink))]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer: Available hours + View profile + lime Request */}
      <div
        className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--dash-border,var(--border))] pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-xs leading-snug">
          <p className="text-[var(--dash-muted,var(--text-secondary))]">
            Available
          </p>
          <p className="font-semibold text-[var(--dash-ink,var(--ink))] tabular-nums">
            {provider.availableFrom} – {provider.availableTo}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="min-h-[40px] rounded-full px-4"
            onClick={() => router.push(profileHref)}
          >
            View profile
          </Button>
          <Button
            type="button"
            variant="accent"
            size="sm"
            className="min-h-[40px] rounded-full px-5 font-semibold"
            onClick={() => router.push(requestHref)}
          >
            Request
          </Button>
        </div>
      </div>
    </article>
  );
}
