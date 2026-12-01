"use client";

import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Car, Home, Users } from "lucide-react";
import type { ProviderFiltersState } from "@/lib/providers";
import { buildProviderHref } from "@/lib/provider-url";
import { cn } from "@/lib/utils";

interface ProviderTypeTabsProps {
  filters: ProviderFiltersState;
}

const tabs = [
  { value: "ALL", label: "All", icon: Users },
  { value: "DRIVER", label: "Drivers", icon: Car },
  { value: "MAID", label: "Maids", icon: Home },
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
      className="inline-flex flex-wrap gap-1 rounded-[12px] border border-border bg-card p-1"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = filters.type === tab.value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => selectType(tab.value)}
            className={cn(
              "relative inline-flex items-center gap-2 rounded-[10px] px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer",
              active
                ? "font-semibold text-ink"
                : "text-text-secondary hover:text-ink"
            )}
          >
            {active && (
              <motion.span
                layoutId="provider-type-pill"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-[10px] bg-lime"
              />
            )}
            <Icon className="relative z-10 h-4 w-4" strokeWidth={1.75} />
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
