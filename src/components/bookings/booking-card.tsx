import Link from "next/link";
import { ArrowRight, Calendar, Car, Clock, Home, MapPin } from "lucide-react";
import type { SafeBookingView } from "@/lib/bookings";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { BookingActions } from "@/components/bookings/booking-actions";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

interface BookingCardProps {
  booking: SafeBookingView;
}

function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(d));
}

export function BookingCard({ booking }: BookingCardProps) {
  const isDriver = booking.provider.type === "DRIVER";

  return (
    <Card className="overflow-hidden">
      <CardHeader className="gap-4 border-b border-border pb-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Avatar
              src={booking.counterparty.image}
              name={booking.counterparty.name}
              size="md"
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-lg font-bold text-ink">
                  {booking.counterparty.name ?? "User"}
                </h3>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-xs font-bold ${
                    isDriver ? "bg-danger-soft text-danger" : "bg-surface text-ink"
                  }`}
                >
                  {isDriver ? (
                    <Car className="h-3 w-3" strokeWidth={2} />
                  ) : (
                    <Home className="h-3 w-3" strokeWidth={2} />
                  )}
                  {isDriver ? "Driver" : "Maid"}
                </span>
              </div>
              <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-ink" strokeWidth={2} />
                <span>
                  {booking.locality}, {booking.city}
                </span>
              </p>
            </div>
          </div>

          <BookingStatusBadge status={booking.status} />
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-4">
        <div className="grid grid-cols-1 gap-2 rounded-2xl border border-border bg-surface p-3 text-xs font-semibold text-ink sm:grid-cols-3">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            {formatDate(booking.startDate)}
            {booking.endDate
              ? ` to ${formatDate(booking.endDate)}`
              : " (Ongoing)"}
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            {booking.startTime} to {booking.endTime}
          </span>

          <span className="font-bold">
            ₹{booking.rateAmountSnapshot.toLocaleString("en-IN")}{" "}
            {RATE_UNIT_LABELS[booking.rateUnitSnapshot]}
          </span>
        </div>

        {booking.message && (
          <p className="line-clamp-2 text-sm font-medium text-muted-foreground">
            &ldquo;{booking.message}&rdquo;
          </p>
        )}
      </CardContent>

      <CardFooter className="flex flex-col items-start justify-between gap-3 border-t border-border bg-surface pt-4 sm:flex-row sm:items-center">
        <BookingActions
          bookingId={booking.id}
          status={booking.status}
          viewerRole={booking.viewerRole}
          startDateIso={new Date(booking.startDate).toISOString()}
          compact
        />

        <Link
          href={`/dashboard/bookings/${booking.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-ink underline underline-offset-4 hover:text-danger"
        >
          <span>View details</span>
          <ArrowRight className="h-4 w-4" strokeWidth={2} />
        </Link>
      </CardFooter>
    </Card>
  );
}
