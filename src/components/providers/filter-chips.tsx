"use client";

import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import type { ProviderFiltersState } from "@/lib/providers";
import { buildProviderHref } from "@/lib/provider-url";
import { DAY_OPTIONS } from "@/lib/validations/provider-profile";
import { Button } from "@/components/ui/button";

interface FilterChipsProps {
  filters: ProviderFiltersState;
}

interface ChipItem {
  key: string;
  label: string;
  onRemove: () => ProviderFiltersState;
}

export function FilterChips({ filters }: FilterChipsProps) {
  const router = useRouter();
  const dayLabelMap = new Map<string, string>(
    DAY_OPTIONS.map((d) => [d.value, d.label])
  );

  const chips: ChipItem[] = [];

  if (filters.type !== "ALL") {
    chips.push({
      key: "type",
      label: filters.type === "DRIVER" ? "Drivers" : "Maids",
      onRemove: () => ({
        ...filters,
        type: "ALL",
        transmission: [],
        vehicleTypes: [],
        services: [],
        liveIn: "ALL",
        page: 1,
      }),
    });
  }

  if (filters.q) {
    chips.push({
      key: "q",
      label: `Search: "${filters.q}"`,
      onRemove: () => ({ ...filters, q: "", page: 1 }),
    });
  }

  if (filters.city) {
    chips.push({
      key: "city",
      label: `City: ${filters.city}`,
      onRemove: () => ({ ...filters, city: "", page: 1 }),
    });
  }

  if (filters.locality) {
    chips.push({
      key: "locality",
      label: `Locality: ${filters.locality}`,
      onRemove: () => ({ ...filters, locality: "", page: 1 }),
    });
  }

  if (filters.rateUnit !== "ALL") {
    const unitLabel =
      filters.rateUnit === "HOUR"
        ? "Hour"
        : filters.rateUnit === "DAY"
        ? "Day"
        : "Month";
    const rangeParts: string[] = [];
    if (filters.rateMin !== undefined) rangeParts.push(`min ₹${filters.rateMin}`);
    if (filters.rateMax !== undefined) rangeParts.push(`max ₹${filters.rateMax}`);
    const rangeText = rangeParts.length > 0 ? ` (${rangeParts.join(", ")})` : "";
    chips.push({
      key: "rate",
      label: `Rate: ${unitLabel}${rangeText}`,
      onRemove: () => ({
        ...filters,
        rateUnit: "ALL",
        rateMin: undefined,
        rateMax: undefined,
        page: 1,
      }),
    });
  }

  if (filters.minExp !== undefined && filters.minExp > 0) {
    chips.push({
      key: "minExp",
      label: `${filters.minExp}+ yrs exp`,
      onRemove: () => ({ ...filters, minExp: undefined, page: 1 }),
    });
  }

  for (const lang of filters.languages) {
    chips.push({
      key: `lang-${lang}`,
      label: lang,
      onRemove: () => ({
        ...filters,
        languages: filters.languages.filter((l) => l !== lang),
        page: 1,
      }),
    });
  }

  for (const day of filters.days) {
    chips.push({
      key: `day-${day}`,
      label: dayLabelMap.get(day) ?? day,
      onRemove: () => ({
        ...filters,
        days: filters.days.filter((d) => d !== day),
        page: 1,
      }),
    });
  }

  for (const trans of filters.transmission) {
    chips.push({
      key: `trans-${trans}`,
      label: trans,
      onRemove: () => ({
        ...filters,
        transmission: filters.transmission.filter((t) => t !== trans),
        page: 1,
      }),
    });
  }

  for (const veh of filters.vehicleTypes) {
    chips.push({
      key: `veh-${veh}`,
      label: veh,
      onRemove: () => ({
        ...filters,
        vehicleTypes: filters.vehicleTypes.filter((v) => v !== veh),
        page: 1,
      }),
    });
  }

  for (const svc of filters.services) {
    chips.push({
      key: `svc-${svc}`,
      label: svc,
      onRemove: () => ({
        ...filters,
        services: filters.services.filter((s) => s !== svc),
        page: 1,
      }),
    });
  }

  if (filters.liveIn !== "ALL") {
    chips.push({
      key: "liveIn",
      label: filters.liveIn === "YES" ? "Live-in: Yes" : "Live-in: No",
      onRemove: () => ({ ...filters, liveIn: "ALL", page: 1 }),
    });
  }

  if (filters.ratingMin !== "ALL") {
    chips.push({
      key: "ratingMin",
      label: `${filters.ratingMin}+ stars`,
      onRemove: () => ({ ...filters, ratingMin: "ALL", page: 1 }),
    });
  }

  if (filters.verifiedOnly) {
    chips.push({
      key: "verifiedOnly",
      label: "Verified only",
      onRemove: () => ({ ...filters, verifiedOnly: false, page: 1 }),
    });
  }

  if (filters.availableOnly) {
    chips.push({
      key: "availableOnly",
      label: "Available now",
      onRemove: () => ({ ...filters, availableOnly: false, page: 1 }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={() => router.push(buildProviderHref(chip.onRemove()))}
          className="inline-flex items-center gap-1.5 rounded-[8px] border-2 border-ink bg-white px-2.5 py-1 text-xs font-bold text-ink shadow-poster-sm transition-colors hover:bg-taxi cursor-pointer"
        >
          <span>{chip.label}</span>
          <X className="h-3.5 w-3.5" strokeWidth={2.5} />
        </button>
      ))}

      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => router.push("/providers")}
        className="h-8 px-2.5 text-xs font-bold underline underline-offset-4"
      >
        Clear all filters
      </Button>
    </div>
  );
}
