import type { BookingTimelineEvent } from "@/lib/bookings";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";

interface BookingTimelineProps {
  events: BookingTimelineEvent[];
}

function formatTimestamp(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

export function BookingTimeline({ events }: BookingTimelineProps) {
  if (events.length === 0) return null;

  return (
    <ol className="space-y-4">
      {events.map((ev) => (
        <li
          key={ev.id}
          className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-start sm:justify-between"
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <BookingStatusBadge status={ev.toStatus} />
              <span className="text-xs font-bold text-ink">
                by {ev.actorRole === "PROVIDER" ? "Provider" : "Hirer"}
              </span>
            </div>
            {ev.note && (
              <p className="text-sm font-medium text-muted-foreground">
                &ldquo;{ev.note}&rdquo;
              </p>
            )}
          </div>
          <span className="shrink-0 text-xs font-semibold text-muted-foreground">
            {formatTimestamp(ev.createdAt)}
          </span>
        </li>
      ))}
    </ol>
  );
}
