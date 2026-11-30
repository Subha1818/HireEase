import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  Briefcase,
  Calendar,
  Car,
  ChevronLeft,
  ChevronRight,
  Clock,
  Home,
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
import { VerificationBadge } from "@/components/providers/verification-badge";
import { RatingBreakdown } from "@/components/reviews/rating-breakdown";
import { ReviewCard } from "@/components/reviews/review-card";
import { Avatar } from "@/components/ui/avatar";
import { BackButton } from "@/components/ui/back-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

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
        <span className="inline-block rounded-2xl border border-border bg-surface px-4 py-2.5 text-sm font-bold text-muted-foreground">
          Currently unavailable
        </span>
      );
    }
    return (
      <Link
        href={`/login?callbackUrl=${encodeURIComponent(`/providers/${providerId}`)}`}
      >
        <Button size="lg">Request to hire</Button>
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
          <Button variant="secondary" size="lg">
            View active request ({activeBooking.status.toLowerCase()})
          </Button>
        </Link>
      );
    }

    if (!isAvailable || !isVerified) {
      return (
        <span className="inline-block rounded-2xl border border-border bg-surface px-4 py-2.5 text-sm font-bold text-muted-foreground">
          Currently unavailable
        </span>
      );
    }

    return (
      <Link href={`/providers/${providerId}/request`}>
        <Button size="lg">Request to hire</Button>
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

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <BackButton fallbackHref="/providers" label="Back to providers" />
      </div>

      {!isVerified && (isOwner || isAdmin) && (
        <div className="flex items-start gap-3 rounded-2xl border border-border bg-lime p-4">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-ink" strokeWidth={2} />
          <div>
            <p className="font-semibold text-sm font-extrabold text-ink">
              Not public yet
            </p>
            <p className="text-xs font-semibold text-ink/85">
              This profile is currently {provider.verificationStatus.toLowerCase()} and is only visible to you and administrators.
            </p>
          </div>
        </div>
      )}

      <Card className="overflow-hidden">
        <div
          className={`flex items-center justify-between border-b border-border px-6 py-3 ${
            isDriver ? "bg-ink text-white" : "bg-surface text-ink"
          }`}
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
            {isDriver ? (
              <Car className="h-4 w-4" strokeWidth={2} />
            ) : (
              <Home className="h-4 w-4" strokeWidth={2} />
            )}
            {isDriver ? "Personal Driver" : "Home Maid"}
          </span>

          <span className="rounded-full border border-border bg-white px-2.5 py-0.5 text-xs font-bold text-ink">
            {provider.isAvailable ? "Available now" : "Currently paused"}
          </span>
        </div>

        <CardHeader className="gap-5 border-b border-border pb-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <Avatar
                src={provider.user.image}
                name={displayName}
                size="lg"
              />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-semibold text-2xl font-extrabold text-ink sm:text-3xl">
                    {displayName}
                  </h1>
                  <VerificationBadge status={provider.verificationStatus} />
                </div>
                <p className="text-base font-semibold text-muted-foreground">
                  {provider.headline}
                </p>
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

          <div className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-3">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-muted-foreground">Expected rate</p>
              <p className="font-semibold text-xl font-extrabold text-ink">
                ₹{provider.rateAmount.toLocaleString("en-IN")}{" "}
                <span className="font-sans text-sm font-semibold text-muted-foreground">
                  {RATE_UNIT_LABELS[provider.rateUnit]}
                </span>
              </p>
            </div>

            <div className="space-y-0.5">
              <p className="text-xs font-bold text-muted-foreground">Experience</p>
              <p className="flex items-center gap-1.5 font-semibold text-xl font-extrabold text-ink">
                <Briefcase className="h-4 w-4 text-ink" strokeWidth={2} />
                <span>
                  {provider.experienceYears}{" "}
                  {provider.experienceYears === 1 ? "year" : "years"}
                </span>
              </p>
            </div>

            <div className="space-y-0.5">
              <p className="text-xs font-bold text-muted-foreground">Location</p>
              <p className="flex items-start gap-1.5 font-semibold text-xl font-extrabold text-ink">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
                <span className="break-words">
                  {provider.locality}, {provider.city}
                </span>
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 pt-6">
          <div className="space-y-2">
            <h2 className="font-semibold text-lg font-bold text-ink">About</h2>
            <p className="text-sm font-medium leading-relaxed text-muted-foreground whitespace-pre-line sm:text-base">
              {provider.bio}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 md:grid-cols-2">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-semibold text-sm font-bold text-ink">
                <Calendar className="h-4 w-4 text-ink" strokeWidth={2} />
                <span>Weekly availability</span>
              </div>
              <AvailabilityDays availableDays={provider.availableDays} />
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                <Clock className="h-4 w-4 text-ink" strokeWidth={2} />
                <span>
                  {provider.availableFrom} to {provider.availableTo}
                </span>
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 font-semibold text-sm font-bold text-ink">
                <Languages className="h-4 w-4 text-ink" strokeWidth={2} />
                <span>Languages spoken</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {provider.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-bold text-ink"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6">
            {isDriver ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-muted-foreground">
                    License type
                  </p>
                  <p className="text-sm font-bold text-ink">
                    {provider.licenseType ?? "Not specified"}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-muted-foreground">
                    Vehicle types
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {provider.vehicleTypes.map((v) => (
                      <span
                        key={v}
                        className="rounded-full border border-border bg-lime px-2.5 py-1 text-xs font-bold text-ink"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-muted-foreground">
                    Transmission
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {provider.transmission.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-white px-2.5 py-1 text-xs font-bold text-ink"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-muted-foreground">
                    Services offered
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {provider.services.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-border bg-lime px-2.5 py-1 text-xs font-bold text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-muted-foreground">
                    Stay preference
                  </p>
                  <p className="text-sm font-bold text-ink">
                    {provider.liveIn
                      ? "Open to live-in arrangement"
                      : "Daily visits only"}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-sm font-medium text-ink">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <p>
              Phone number and email are kept private and shared only after a
              booking request is accepted.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Ratings & Reviews */}
      <section className="space-y-5">
        <h2 className="font-semibold text-2xl font-extrabold text-ink">
          Reviews &amp; ratings
        </h2>

        <RatingBreakdown
          ratingAvg={provider.ratingAvg}
          ratingCount={provider.ratingCount}
          breakdown={reviewsData.breakdown}
        />

        {reviewsData.items.length === 0 ? (
          <Card className="p-6 text-sm font-medium text-muted-foreground">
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
                    className="inline-flex h-9 items-center gap-1 rounded-2xl border border-border bg-white px-3 text-xs font-bold text-ink hover:bg-lime"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={2} />
                    <span>Prev</span>
                  </Link>
                )}
                <span className="text-xs font-bold text-muted-foreground">
                  Page {reviewsData.page} of {reviewsData.totalPages}
                </span>
                {reviewsData.page < reviewsData.totalPages && (
                  <Link
                    href={`/providers/${provider.id}?reviewsPage=${
                      reviewsData.page + 1
                    }`}
                    className="inline-flex h-9 items-center gap-1 rounded-2xl border border-border bg-white px-3 text-xs font-bold text-ink hover:bg-lime"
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
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <Card className="p-8 text-sm font-medium text-muted-foreground">
            Loading provider profile...
          </Card>
        </div>
      }
    >
      <ProviderDetailContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
