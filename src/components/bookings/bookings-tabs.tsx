"use client";

import { useState } from "react";
import Link from "next/link";
import type { SafeBookingView } from "@/lib/bookings";
import { BookingCard } from "@/components/bookings/booking-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type TabKey = "ALL" | "PENDING" | "ACCEPTED" | "COMPLETED" | "CLOSED";

interface BookingsTabsProps {
  bookings: SafeBookingView[];
  viewerRole: "HIRER" | "PROVIDER";
}

export function BookingsTabs({ bookings, viewerRole }: BookingsTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("ALL");

  const pendingList = bookings.filter((b) => b.status === "PENDING");
  const acceptedList = bookings.filter((b) => b.status === "ACCEPTED");
  const completedList = bookings.filter((b) => b.status === "COMPLETED");
  const closedList = bookings.filter(
    (b) => b.status === "REJECTED" || b.status === "CANCELLED"
  );

  const tabs: Array<{
    key: TabKey;
    label: string;
    emptyTitle: string;
    count: number;
    items: SafeBookingView[];
  }> = [
    {
      key: "ALL",
      label: "All",
      emptyTitle: "No bookings yet",
      count: bookings.length,
      items: bookings,
    },
    {
      key: "PENDING",
      label: "Pending",
      emptyTitle: "No pending requests",
      count: pendingList.length,
      items: pendingList,
    },
    {
      key: "ACCEPTED",
      label: "Accepted",
      emptyTitle: "No accepted bookings",
      count: acceptedList.length,
      items: acceptedList,
    },
    {
      key: "COMPLETED",
      label: "Completed",
      emptyTitle: "No completed bookings",
      count: completedList.length,
      items: completedList,
    },
    {
      key: "CLOSED",
      label: "Closed",
      emptyTitle: "No closed bookings",
      count: closedList.length,
      items: closedList,
    },
  ];

  const currentTab = tabs.find((t) => t.key === activeTab) ?? tabs[0];

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Filter bookings by status"
        className="flex flex-wrap gap-2"
      >
        {tabs.map((tab) => {
          const isActive = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "inline-flex items-center gap-2 rounded-[10px] border-2 border-ink px-3.5 py-2 text-sm font-bold transition-colors cursor-pointer",
                isActive
                  ? "bg-taxi text-ink shadow-poster-sm"
                  : "bg-white text-ink hover:bg-sky"
              )}
            >
              <span>{tab.label}</span>
              <span className="rounded-[6px] border-2 border-ink bg-paper px-1.5 py-0.5 text-xs font-bold text-ink">
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {currentTab.items.length === 0 ? (
        <Card className="p-8 text-center">
          <h2 className="font-heading text-xl font-bold text-ink">
            {currentTab.emptyTitle}
          </h2>
          <p className="mt-1.5 text-sm font-medium text-ink-muted">
            {viewerRole === "HIRER"
              ? "Browse verified drivers and maids to send your first hire request."
              : "Requests from families in your city will appear here."}
          </p>
          {viewerRole === "HIRER" && (
            <div className="mt-5">
              <Link href="/providers">
                <Button>Browse providers</Button>
              </Link>
            </div>
          )}
        </Card>
      ) : (
        <div className="space-y-4">
          {currentTab.items.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      )}
    </div>
  );
}
