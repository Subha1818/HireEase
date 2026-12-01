import Link from "next/link";
import { ArrowRight, Calendar, Car, Check, Clock, Home, MapPin } from "lucide-react";
import type { SafeBookingView } from "@/lib/bookings";
import { DAY_OPTIONS, RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { BookingActions } from "@/components/bookings/booking-actions";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { Avatar } from "@/components/ui/avatar";

interface BookingCardProps {
  booking: SafeBookingView;
  showWorkDays?: boolean;
}

function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(d));
}

function BookingStepper({ status }: { status: SafeBookingView["status"] }) {
  if (status === "REJECTED" || status === "CANCELLED") return null;

  const steps = [
    { label: "Requested", done: true },
    {
      label: "Accepted",
      done: status === "ACCEPTED" || status === "COMPLETED",
    },
    { label: "Completed", done: status === "COMPLETED" },
  ];

  return (
    <div className="flex items-center gap-2 pt-1">
      {steps.map((step, idx) => (
        <div key={step.label} className="flex flex-1 items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                step.done
                  ? "bg-lime text-ink"
                  : "border border-border bg-inset text-muted-foreground"
              }`}
            >
              {step.done ? <Check className="h-3 w-3" strokeWidth={2.5} /> : idx + 1}
            </span>
            <span
              className={`text-xs font-semibold ${
                step.done ? "text-ink" : "text-muted-foreground"
              }`}
            >
              {step.label}
            </span>
          </div>
          {idx < steps.length - 1 && (
            <div
              className={`h-px flex-1 ${
                steps[idx + 1].done ? "bg-ink" : "bg-border"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export function BookingCard({ booking, showWorkDays = false }: BookingCardProps) {
  const isDriver = booking.provider.type === "DRIVER";
  const dayLabelMap = new Map<string, string>(
    DAY_OPTIONS.map((d) => [d.value, d.label])
  );

  return (
    <article className="hx-card-interactive overflow-hidden rounded-[20px] border border-border bg-card text-foreground">
      <div
        className={`flex items-center justify-between border-b border-border px-5 py-2.5 ${
          isDriver
            ? "bg-slate-100 text-slate-700"
            : "bg-tan-100 text-tan-700"
        }`}
      >
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide">
          {isDriver ? (
            <Car className="h-3.5 w-3.5" strokeWidth={2} />
          ) : (
            <Home className="h-3.5 w-3.5" strokeWidth={2} />
          )}
          {isDriver ? "Driver" : "Maid"} ·{" "}
          {booking.engagement === "ONE_TIME" ? "One-time" : "Ongoing"}
        </span>

        <BookingStatusBadge status={booking.status} />
      </div>

      <div className="space-y-4 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Avatar
              src={booking.counterparty.image}
              name={booking.counterparty.name}
              size="md"
            />
            <div className="space-y-0.5">
              <h3 className="text-base font-semibold text-ink">
                {booking.counterparty.name ?? "User"}
              </h3>
              <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-ink" strokeWidth={1.75} />
                <span>
                  {booking.locality}, {booking.city}
                </span>
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-inset px-3 py-1.5 text-left sm:text-right">
            <p className="text-[11px] font-medium text-muted-foreground">
              Rate
            </p>
            <p className="text-sm font-bold text-ink">
              ₹{booking.rateAmountSnapshot.toLocaleString("en-IN")}{" "}
              <span className="font-normal text-muted-foreground">
                {RATE_UNIT_LABELS[booking.rateUnitSnapshot]}
              </span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 rounded-2xl border border-border bg-inset p-3 text-xs font-semibold text-ink sm:grid-cols-2">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            {formatDate(booking.startDate)}
            {booking.endDate
              ? ` to ${formatDate(booking.endDate)}`
              : " (Ongoing)"}
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            {booking.startTime} to {booking.endTime}
          </span>
        </div>

        {showWorkDays && booking.workDays.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {booking.workDays.map((day) => (
              <span
                key={day}
                className="rounded-full border border-border bg-inset px-2.5 py-0.5 text-xs font-semibold text-ink"
              >
                {dayLabelMap.get(day) ?? day}
              </span>
            ))}
          </div>
        )}

        {booking.message && (
          <p className="line-clamp-2 text-sm font-medium text-muted-foreground">
            &ldquo;{booking.message}&rdquo;
          </p>
        )}

        <BookingStepper status={booking.status} />
      </div>

      <div className="flex flex-col items-start justify-between gap-3 border-t border-border bg-inset px-5 py-3.5 sm:flex-row sm:items-center">
        <BookingActions
          bookingId={booking.id}
          status={booking.status}
          viewerRole={booking.viewerRole}
          startDateIso={new Date(booking.startDate).toISOString()}
          compact
        />

        <Link
          href={`/dashboard/bookings/${booking.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline-offset-4 hover:text-lime-text hover:underline"
        >
          <span>View details</span>
          <ArrowRight className="hx-arrow-slide h-4 w-4" strokeWidth={1.75} />
        </Link>
      </div>
    </article>
  );
}
