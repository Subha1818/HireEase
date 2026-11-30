"use client";

import { useRouter } from "next/navigation";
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
      className="inline-flex flex-wrap gap-2"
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
              "inline-flex items-center gap-2 rounded-[10px] border-2 border-ink px-4 py-2 text-sm font-bold transition-[transform,box-shadow,background-color] duration-150 cursor-pointer",
              active
                ? "bg-taxi text-ink shadow-poster-sm"
                : "bg-white text-ink hover:bg-sky"
            )}
          >
            <Icon className="h-4 w-4" strokeWidth={2} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
