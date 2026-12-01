"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { SafeBookingView } from "@/lib/bookings";
import { BookingCard } from "@/components/bookings/booking-card";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { EmptyState } from "@/components/providers/empty-state";
import { cn } from "@/lib/utils";

type TabKey = "ALL" | "PENDING" | "ACCEPTED" | "COMPLETED" | "CLOSED";

interface BookingsTabsProps {
  bookings: SafeBookingView[];
  viewerRole: "HIRER" | "PROVIDER";
}

export function BookingsTabs({ bookings, viewerRole }: BookingsTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>(
    viewerRole === "PROVIDER" ? "PENDING" : "ALL"
  );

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
  }> =
    viewerRole === "PROVIDER"
      ? [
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
          {
            key: "ALL",
            label: "All",
            emptyTitle: "No bookings yet",
            count: bookings.length,
            items: bookings,
          },
        ]
      : [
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
        className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-border bg-card p-1.5"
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
                "relative inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer",
                isActive
                  ? "text-ink"
                  : "text-muted-foreground hover:text-ink"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="bookings-tab-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-lime"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
              <span
                className={cn(
                  "relative z-10 rounded-full px-2 py-0.5 text-xs font-bold",
                  isActive
                    ? "bg-ink text-white"
                    : "border border-border bg-inset text-ink"
                )}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {currentTab.items.length === 0 ? (
        <EmptyState
          title={currentTab.emptyTitle}
          description={
            viewerRole === "HIRER"
              ? "Browse verified drivers and maids to send your first hire request."
              : "Requests from families in your city will appear here."
          }
          actionLabel={viewerRole === "HIRER" ? "Browse providers" : undefined}
          actionHref={viewerRole === "HIRER" ? "/providers" : undefined}
        />
      ) : (
        <Stagger key={currentTab.key} className="space-y-4">
          {currentTab.items.map((booking, index) => (
            <StaggerItem key={booking.id} index={index}>
              <BookingCard
                booking={booking}
                showWorkDays={viewerRole === "PROVIDER"}
              />
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </div>
  );
}
