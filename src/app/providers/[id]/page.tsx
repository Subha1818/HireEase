import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Languages,
  Lock,
  MapPin,
} from "lucide-react";
import { auth } from "@/auth";
import { getActiveBookingForHirerAndProvider } from "@/lib/bookings";
import { getProviderById } from "@/lib/providers";
import { getProviderReviews } from "@/lib/reviews";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { AvailabilityDays } from "@/components/providers/availability-days";
import { RatingBreakdown } from "@/components/reviews/rating-breakdown";
import { ReviewCard } from "@/components/reviews/review-card";
import { Avatar } from "@/components/ui/avatar";
import { BackButton } from "@/components/ui/back-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { DelayedLoader } from "@/components/ui/delayed-loader";

interface ProviderDetailPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ reviewsPage?: string }>;
}

export async function generateMetadata({
  params,
}: ProviderDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const provider = await getProviderById(id);

  if (!provider || provider.verificationStatus !== "VERIFIED") {
    return {
      title: "Provider not found | HireEase",
      description: "The requested provider profile could not be found.",
    };
  }

  const roleLabel = provider.type === "DRIVER" ? "Driver" : "Maid";
  const name = provider.user.name ?? "Service Provider";

  return {
    title: `${name} | ${roleLabel} in ${provider.locality}, ${provider.city} | HireEase`,
    description: provider.headline,
  };
}

async function RequestToHireButton({
  providerId,
  isAvailable,
  isVerified,
}: {
  providerId: string;
  isAvailable: boolean;
  isVerified: boolean;
}) {
  const session = await auth();
  const user = session?.user;

  if (!user) {
    if (!isAvailable || !isVerified) {
      return (
        <span className="inline-flex items-center rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-bg,var(--canvas))] px-4 py-2 text-sm font-medium text-[var(--dash-muted,var(--text-secondary))]">
          Currently unavailable
        </span>
      );
    }
    return (
      <Link
        href={`/login?callbackUrl=${encodeURIComponent(`/providers/${providerId}`)}`}
      >
        <Button
          variant="accent"
          size="lg"
          className="min-h-[44px] rounded-full px-6 font-semibold"
        >
          Request to hire
        </Button>
      </Link>
    );
  }

  if (user.role === "HIRER") {
    const activeBooking = await getActiveBookingForHirerAndProvider(
      user.id,
      providerId
    );

    if (activeBooking) {
      return (
        <Link href={`/dashboard/bookings/${activeBooking.id}`}>
          <Button
            variant="secondary"
            size="lg"
            className="min-h-[44px] rounded-full px-5 font-semibold"
          >
            View active request ({activeBooking.status.toLowerCase()})
          </Button>
        </Link>
      );
    }

    if (!isAvailable || !isVerified) {
      return (
        <span className="inline-flex items-center rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-bg,var(--canvas))] px-4 py-2 text-sm font-medium text-[var(--dash-muted,var(--text-secondary))]">
          Currently unavailable
        </span>
      );
    }

    return (
      <Link href={`/providers/${providerId}/request`}>
        <Button
          variant="accent"
          size="lg"
          className="min-h-[44px] rounded-full px-6 font-semibold"
        >
          Request to hire
        </Button>
      </Link>
    );
  }

  return null;
}

async function ProviderDetailContent({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ reviewsPage?: string }>;
}) {
  const [{ id }, { reviewsPage }, session] = await Promise.all([
    params,
    searchParams,
    auth(),
  ]);

  const provider = await getProviderById(id);
  if (!provider) {
    notFound();
  }

  const isOwner = session?.user?.id === provider.user.id;
  const isAdmin = session?.user?.role === "ADMIN";
  const isVerified = provider.verificationStatus === "VERIFIED";

  if (!isVerified && !isOwner && !isAdmin) {
    notFound();
  }

  const rawReviewsPage = Number(reviewsPage ?? "1") || 1;
  const reviewsData = await getProviderReviews(provider.id, rawReviewsPage);

  const isDriver = provider.type === "DRIVER";
  const displayName = provider.user.name ?? "Service Provider";
  const unitLabel = RATE_UNIT_LABELS[provider.rateUnit].replace("per ", "/ ");

  return (
    <div className="space-y-6">
      <div>
        <BackButton
          fallbackHref="/providers"
          label="Back to providers"
          className="rounded-full"
        />
      </div>

      {!isVerified && (isOwner || isAdmin) && (
        <div className="flex items-start gap-3 rounded-[var(--dash-radius-card,24px)] border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] p-5">
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--dash-warning-text,var(--status-pending))]"
            strokeWidth={1.75}
          />
          <div>
            <p className="text-sm font-semibold text-[var(--dash-ink,var(--ink))]">
              Not public yet
            </p>
            <p className="text-xs text-[var(--dash-muted,var(--text-secondary))]">
              This profile is currently {provider.verificationStatus.toLowerCase()} and is only visible to you and administrators.
            </p>
          </div>
        </div>
      )}

      <Card className="overflow-hidden">
        <CardHeader className="gap-6 border-b border-[var(--dash-border,var(--border))] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <Avatar
                src={provider.user.image}
                name={displayName}
                size="xl"
                onlineDot={provider.isAvailable}
              />
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-display text-2xl leading-tight font-extrabold tracking-[-0.03em] text-[var(--dash-ink,var(--ink))] sm:text-[32px]">
                    {displayName}
                  </h1>
                  {isVerified && (
                    <span className="inline-flex items-center rounded-full bg-[var(--dash-success-bg,var(--status-accepted-bg))] px-2.5 py-0.5 text-xs font-semibold text-[var(--dash-success-text,var(--status-accepted))]">
                      Verified
                    </span>
                  )}
                </div>

                <p className="text-sm font-medium text-[var(--dash-ink,var(--ink))]">
                  {provider.headline}
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--dash-muted,var(--text-secondary))]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                    <span>
                      {provider.locality}, {provider.city}
                    </span>
                  </span>
                  <span>·</span>
                  <span>{isDriver ? "Personal Driver" : "Home Maid"}</span>
                  <span>·</span>
                  <span>
                    {provider.isAvailable ? "Available now" : "Currently paused"}
                  </span>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <RequestToHireButton
                providerId={provider.id}
                isAvailable={provider.isAvailable}
                isVerified={isVerified}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-4 rounded-2xl bg-[var(--dash-bg,var(--canvas))] px-5 py-4">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-display text-[30px] leading-none font-extrabold tracking-[-0.03em] text-[var(--dash-ink,var(--ink))] tabular-nums">
                ₹{provider.rateAmount.toLocaleString("en-IN")}
              </span>
              <span className="text-sm font-medium text-[var(--dash-muted,var(--text-secondary))]">
                {unitLabel} · {provider.experienceYears}{" "}
                {provider.experienceYears === 1 ? "year" : "years"} experience
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--dash-ink,var(--ink))] tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[var(--dash-muted,var(--text-secondary))]" strokeWidth={1.75} />
              <span>
                {provider.availableFrom} – {provider.availableTo}
              </span>
            </span>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 p-6 sm:p-8">
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-[var(--dash-ink,var(--ink))]">
              About
            </h2>
            <p className="text-sm leading-relaxed text-[var(--dash-muted,var(--text-secondary))] whitespace-pre-line">
              {provider.bio}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[var(--dash-border,var(--border))] pt-6 md:grid-cols-2">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--dash-ink,var(--ink))]">
                <Calendar className="h-4 w-4" strokeWidth={1.75} />
                <span>Weekly availability</span>
              </div>
              <AvailabilityDays availableDays={provider.availableDays} />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--dash-ink,var(--ink))]">
                <Languages className="h-4 w-4" strokeWidth={1.75} />
                <span>Languages spoken</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {provider.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] px-3.5 py-1.5 text-[13px] font-medium text-[var(--dash-ink,var(--ink))]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--dash-border,var(--border))] pt-6">
            {isDriver ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[var(--dash-muted,var(--text-secondary))]">
                    License type
                  </p>
                  <p className="text-sm font-semibold text-[var(--dash-ink,var(--ink))]">
                    {provider.licenseType ?? "Not specified"}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-[var(--dash-muted,var(--text-secondary))]">
                    Vehicle types
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {provider.vehicleTypes.map((v) => (
                      <span
                        key={v}
                        className="rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] px-3 py-1 text-[13px] font-medium text-[var(--dash-ink,var(--ink))]"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-[var(--dash-muted,var(--text-secondary))]">
                    Transmission
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {provider.transmission.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] px-3 py-1 text-[13px] font-medium text-[var(--dash-ink,var(--ink))]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[var(--dash-muted,var(--text-secondary))]">
                    Services offered
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {provider.services.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] px-3.5 py-1.5 text-[13px] font-medium text-[var(--dash-ink,var(--ink))]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[var(--dash-muted,var(--text-secondary))]">
                    Stay preference
                  </p>
                  <p className="text-sm font-semibold text-[var(--dash-ink,var(--ink))]">
                    {provider.liveIn
                      ? "Open to live-in arrangement"
                      : "Daily visits only"}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-start gap-3 rounded-2xl bg-[var(--dash-bg,var(--canvas))] px-4 py-3 text-xs font-medium text-[var(--dash-muted,var(--text-secondary))]">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dash-ink,var(--ink))]" strokeWidth={1.75} />
            <p>
              Phone number and email are kept private and shared only after a
              booking request is accepted.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Ratings & Reviews */}
      <section className="space-y-4">
        <h2 className="text-base font-semibold text-[var(--dash-ink,var(--ink))]">
          Reviews &amp; ratings
        </h2>

        <RatingBreakdown
          ratingAvg={provider.ratingAvg}
          ratingCount={provider.ratingCount}
          breakdown={reviewsData.breakdown}
        />

        {reviewsData.items.length === 0 ? (
          <Card className="p-6 text-sm text-[var(--dash-muted,var(--text-secondary))]">
            No reviews posted yet for this provider.
          </Card>
        ) : (
          <div className="space-y-4">
            {reviewsData.items.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}

            {reviewsData.totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 pt-2">
                {reviewsData.page > 1 && (
                  <Link
                    href={`/providers/${provider.id}?reviewsPage=${
                      reviewsData.page - 1
                    }`}
                    className="inline-flex h-9 items-center gap-1 rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] px-3.5 text-xs font-semibold text-[var(--dash-ink,var(--ink))] hover:border-[var(--dash-border-strong,var(--border-strong))]"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={2} />
                    <span>Prev</span>
                  </Link>
                )}
                <span className="text-xs font-medium text-[var(--dash-muted,var(--text-secondary))] tabular-nums">
                  Page {reviewsData.page} of {reviewsData.totalPages}
                </span>
                {reviewsData.page < reviewsData.totalPages && (
                  <Link
                    href={`/providers/${provider.id}?reviewsPage=${
                      reviewsData.page + 1
                    }`}
                    className="inline-flex h-9 items-center gap-1 rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] px-3.5 text-xs font-semibold text-[var(--dash-ink,var(--ink))] hover:border-[var(--dash-border-strong,var(--border-strong))]"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" strokeWidth={2} />
                  </Link>
                )}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

export default function ProviderDetailPage({
  params,
  searchParams,
}: ProviderDetailPageProps) {
  return (
    <Suspense fallback={<DelayedLoader variant="route" />}>
      <ProviderDetailContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
