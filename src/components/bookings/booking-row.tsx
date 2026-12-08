"use client";

import { useRouter } from "next/navigation";
import type { SafeBookingView } from "@/lib/bookings";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(new Date(d));
}

export function BookingRow({ booking }: { booking: SafeBookingView }) {
  const router = useRouter();
  const isDriver = booking.provider.type === "DRIVER";
  const detailHref = `/dashboard/bookings/${booking.id}`;

  let actionLabel = "Details";
  let actionHref = detailHref;

  if (booking.status === "PENDING") {
    actionLabel = "Message";
  } else if (booking.status === "COMPLETED") {
    actionLabel = booking.review ? "Rebook" : "Leave review";
    if (booking.review) {
      actionHref = `/providers/${booking.provider.id}`;
    }
  } else if (
    booking.status === "CANCELLED" ||
    booking.status === "REJECTED"
  ) {
    actionLabel = "Rebook";
    actionHref = `/providers/${booking.provider.id}`;
  }

  return (
    <div
      role="link"
      tabIndex={0}
      onClick={() => router.push(detailHref)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          router.push(detailHref);
        }
      }}
      className="flex flex-col justify-between gap-3 p-4 transition-colors duration-150 hover:bg-[var(--dash-bg)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--dash-ink)] sm:flex-row sm:items-center cursor-pointer"
    >
      <div className="flex min-w-0 items-center gap-3.5">
        <Avatar
          src={booking.counterparty.image}
          name={booking.counterparty.name}
          size="md"
        />
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold text-[var(--dash-ink)]">
            {booking.counterparty.name ?? "Provider"}
          </p>
          <p className="mt-0.5 text-xs text-[var(--dash-muted)]">
            {isDriver ? "Driver" : "Maid"} · {formatDate(booking.startDate)} ·{" "}
            {booking.startTime}–{booking.endTime} · {booking.locality}
          </p>
        </div>
      </div>

      <div
        className="flex shrink-0 items-center gap-2.5 self-end sm:self-center"
        onClick={(e) => e.stopPropagation()}
      >
        <BookingStatusBadge status={booking.status} />
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="rounded-full"
          onClick={() => router.push(actionHref)}
        >
          {actionLabel}
        </Button>
      </div>
    </div>
  );
}
