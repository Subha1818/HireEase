import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  Calendar,
  Car,
  Clock,
  Home,
  Lock,
  MapPin,
  Phone,
} from "lucide-react";
import { auth } from "@/auth";
import { getBookingByIdForUser } from "@/lib/bookings";
import { isReviewEditable } from "@/lib/reviews";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { BookingActions } from "@/components/bookings/booking-actions";
import { BookingReviewSection } from "@/components/bookings/booking-review-section";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { BookingTimeline } from "@/components/bookings/booking-timeline";
import { AvailabilityDays } from "@/components/providers/availability-days";
import { Avatar } from "@/components/ui/avatar";
import { BackButton } from "@/components/ui/back-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BookingDetailPageProps {
  params: Promise<{ id: string }>;
}

function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(d));
}

async function BookingDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  if (!session.user.onboardingComplete) {
    redirect("/onboarding");
  }

  const booking = await getBookingByIdForUser(id, session.user.id);
  if (!booking) {
    notFound();
  }

  const isDriver = booking.provider.type === "DRIVER";

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <BackButton fallbackHref="/dashboard/bookings" label="Back to bookings" />

        {booking.viewerRole === "HIRER" && (
          <Link
            href={`/providers/${booking.provider.id}`}
            className="text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            View provider profile
          </Link>
        )}
      </div>

      <Card className="overflow-hidden">
        <div
          className={`flex items-center justify-between border-b border-border px-6 py-3 ${
            isDriver ? "bg-danger-soft text-danger" : "bg-surface text-ink"
          }`}
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
            {isDriver ? (
              <Car className="h-4 w-4" strokeWidth={2} />
            ) : (
              <Home className="h-4 w-4" strokeWidth={2} />
            )}
            {isDriver ? "Driver Booking" : "Maid Booking"} ·{" "}
            {booking.engagement === "ONE_TIME" ? "One-time" : "Ongoing"}
          </span>

          <BookingStatusBadge status={booking.status} />
        </div>

        <CardHeader className="gap-4 border-b border-border pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Avatar
                src={booking.counterparty.image}
                name={booking.counterparty.name}
                size="lg"
              />
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground">
                  {booking.viewerRole === "HIRER" ? "Provider" : "Hirer"}
                </p>
                <CardTitle className="font-semibold text-2xl font-extrabold">
                  {booking.counterparty.name ?? "User"}
                </CardTitle>
                <p className="text-sm font-semibold text-muted-foreground">
                  {booking.locality}, {booking.city}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface px-4 py-2.5">
              <p className="text-xs font-bold text-muted-foreground">Rate snapshot</p>
              <p className="font-semibold text-lg font-extrabold text-ink">
                ₹{booking.rateAmountSnapshot.toLocaleString("en-IN")}{" "}
                <span className="font-sans text-xs font-semibold text-muted-foreground">
                  {RATE_UNIT_LABELS[booking.rateUnitSnapshot]}
                </span>
              </p>
            </div>
          </div>

          <BookingActions
            bookingId={booking.id}
            status={booking.status}
            viewerRole={booking.viewerRole}
            startDateIso={new Date(booking.startDate).toISOString()}
          />
        </CardHeader>

        <CardContent className="space-y-6 pt-6">
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-2">
            <div className="space-y-1">
              <p className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                <Calendar className="h-3.5 w-3.5 text-ink" strokeWidth={2} />
                Dates
              </p>
              <p className="text-sm font-bold text-ink">
                {formatDate(booking.startDate)}
                {booking.endDate
                  ? ` to ${formatDate(booking.endDate)}`
                  : " (Ongoing)"}
              </p>
            </div>

            <div className="space-y-1">
              <p className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-ink" strokeWidth={2} />
                Shift hours
              </p>
              <p className="text-sm font-bold text-ink">
                {booking.startTime} to {booking.endTime}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-muted-foreground">Work days</p>
            <AvailabilityDays availableDays={booking.workDays} />
          </div>

          {booking.message && (
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-muted-foreground">
                Request message
              </p>
              <p className="rounded-2xl border border-border bg-surface p-3.5 text-sm font-medium text-ink">
                {booking.message}
              </p>
            </div>
          )}

          {booking.providerNote && (
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-muted-foreground">Provider note</p>
              <p className="rounded-2xl border border-border bg-surface p-3.5 text-sm font-semibold text-ink">
                {booking.providerNote}
              </p>
            </div>
          )}

          <div className="border-t border-border pt-6">
            {booking.contactUnlocked ? (
              <div className="space-y-3 rounded-2xl border border-border bg-lime p-5 text-white">
                <p className="font-semibold text-base font-bold">
                  Contact details unlocked
                </p>
                <div className="space-y-2 text-sm font-semibold">
                  {booking.counterparty.phone && (
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 shrink-0" strokeWidth={2} />
                      <a
                        href={`tel:${booking.counterparty.phone}`}
                        className="underline underline-offset-4 hover:text-taxi"
                      >
                        {booking.counterparty.phone}
                      </a>
                    </p>
                  )}
                  {booking.address && (
                    <p className="flex items-start gap-2">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0"
                        strokeWidth={2}
                      />
                      <span>
                        {booking.address}, {booking.locality}, {booking.city}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-sm font-medium text-ink">
                <Lock
                  className="mt-0.5 h-4 w-4 shrink-0 text-ink"
                  strokeWidth={2}
                />
                <p>
                  Phone numbers and full service address are hidden until this
                  request is accepted.
                </p>
              </div>
            )}
          </div>

          {booking.status === "COMPLETED" && (
            <BookingReviewSection
              bookingId={booking.id}
              hirerName={
                booking.viewerRole === "HIRER"
                  ? session.user.name ?? "You"
                  : booking.counterparty.name
              }
              hirerImage={
                booking.viewerRole === "HIRER"
                  ? session.user.image ?? null
                  : booking.counterparty.image
              }
              review={booking.review ?? null}
              editable={
                booking.review
                  ? isReviewEditable(booking.review.createdAt)
                  : false
              }
              viewerIsHirer={booking.viewerRole === "HIRER"}
            />
          )}

          {booking.events && booking.events.length > 0 && (
            <div className="space-y-3 border-t border-border pt-6">
              <h2 className="font-semibold text-lg font-bold text-ink">
                Activity timeline
              </h2>
              <BookingTimeline events={booking.events} />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function BookingDetailPage({ params }: BookingDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <Card className="p-8 text-sm font-medium text-muted-foreground">
            Loading booking details...
          </Card>
        </div>
      }
    >
      <BookingDetailContent params={params} />
    </Suspense>
  );
}
