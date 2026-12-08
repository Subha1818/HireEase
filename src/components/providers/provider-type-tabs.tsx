"use client";

import { useRouter } from "next/navigation";
import type { ProviderFiltersState } from "@/lib/providers";
import { buildProviderHref } from "@/lib/provider-url";
import { cn } from "@/lib/utils";

interface ProviderTypeTabsProps {
  filters: ProviderFiltersState;
}

const tabs = [
  { value: "ALL", label: "All" },
  { value: "DRIVER", label: "Drivers" },
  { value: "MAID", label: "Maids" },
] as const;

export function ProviderTypeTabs({ filters }: ProviderTypeTabsProps) {
  const router = useRouter();

  function selectType(nextType: "ALL" | "DRIVER" | "MAID") {
    const next: ProviderFiltersState = {
      ...filters,
      type: nextType,
      page: 1,
      transmission: nextType === "DRIVER" ? filters.transmission : [],
      vehicleTypes: nextType === "DRIVER" ? filters.vehicleTypes : [],
      services: nextType === "MAID" ? filters.services : [],
      liveIn: nextType === "MAID" ? filters.liveIn : "ALL",
    };
    router.push(buildProviderHref(next));
  }

  return (
    <div
      role="tablist"
      aria-label="Provider type"
      className="inline-flex flex-wrap items-center gap-2"
    >
      {tabs.map((tab) => {
        const active = filters.type === tab.value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => selectType(tab.value)}
            className={cn(
              "inline-flex min-h-[38px] items-center rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink,var(--ink))] focus-visible:ring-offset-2 cursor-pointer",
              active
                ? "bg-[var(--dash-ink,var(--ink))] text-white"
                : "border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] text-[var(--dash-ink,var(--ink))] hover:border-[var(--dash-border-strong,var(--border-strong))]"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
