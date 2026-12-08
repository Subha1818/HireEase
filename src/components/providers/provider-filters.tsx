"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { ProviderFiltersState } from "@/lib/providers";
import { buildProviderHref } from "@/lib/provider-url";
import {
  MAID_SERVICE_OPTIONS,
  TRANSMISSION_OPTIONS,
} from "@/lib/validations/provider-profile";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";

interface ProviderFiltersProps {
  filters: ProviderFiltersState;
  cities: string[];
}

function toggleItem(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

export function ProviderFilters({ filters, cities }: ProviderFiltersProps) {
  const router = useRouter();
  const [sheetOpen, setSheetOpen] = useState(false);

  function apply(partial: Partial<ProviderFiltersState>) {
    router.push(buildProviderHref({ ...filters, ...partial, page: 1 }));
  }

  function clearAll() {
    router.push("/providers");
  }

  const hasActiveFilters =
    filters.verifiedOnly ||
    filters.availableOnly ||
    filters.liveIn !== "ALL" ||
    Boolean(filters.city) ||
    Boolean(filters.q) ||
    filters.rateUnit !== "ALL" ||
    filters.rateMax !== undefined ||
    filters.minExp !== undefined ||
    filters.services.length > 0 ||
    filters.transmission.length > 0;

  const skillChips =
    filters.type === "DRIVER"
      ? TRANSMISSION_OPTIONS.slice(0, 2)
      : MAID_SERVICE_OPTIONS.slice(0, 2);

  const chipBar = (
    <div className="flex flex-wrap items-center gap-2">
      {/* Verified */}
      <Chip
        variant={filters.verifiedOnly ? "lime" : "default"}
        onClick={() => apply({ verifiedOnly: !filters.verifiedOnly })}
      >
        <span>Verified</span>
        {filters.verifiedOnly && <X className="h-3.5 w-3.5" strokeWidth={2.25} />}
      </Chip>

      {/* Available now */}
      <Chip
        variant={filters.availableOnly ? "lime" : "default"}
        onClick={() => apply({ availableOnly: !filters.availableOnly })}
      >
        <span>Available now</span>
        {filters.availableOnly && <X className="h-3.5 w-3.5" strokeWidth={2.25} />}
      </Chip>

      {/* Live-in (shown for All or Maids) */}
      {filters.type !== "DRIVER" && (
        <Chip
          variant={filters.liveIn === "YES" ? "lime" : "default"}
          onClick={() =>
            apply({ liveIn: filters.liveIn === "YES" ? "ALL" : "YES" })
          }
        >
          <span>Live-in</span>
          {filters.liveIn === "YES" && (
            <X className="h-3.5 w-3.5" strokeWidth={2.25} />
          )}
        </Chip>
      )}

      {/* Skill chips */}
      {skillChips.map((skill) => {
        const isDriverSkill = filters.type === "DRIVER";
        const active = isDriverSkill
          ? filters.transmission.includes(skill)
          : filters.services.includes(skill);

        return (
          <Chip
            key={skill}
            variant={active ? "lime" : "default"}
            onClick={() =>
              isDriverSkill
                ? apply({
                    transmission: toggleItem(filters.transmission, skill),
                  })
                : apply({ services: toggleItem(filters.services, skill) })
            }
          >
            <span>{skill}</span>
            {active && <X className="h-3.5 w-3.5" strokeWidth={2.25} />}
          </Chip>
        );
      })}

      {/* City dropdown pill */}
      <div className="relative">
        <select
          aria-label="Filter by city"
          value={filters.city}
          onChange={(e) => apply({ city: e.target.value })}
          className={
            filters.city
              ? "h-9 appearance-none rounded-full bg-[var(--dash-lime,var(--lime))] pl-3.5 pr-8 text-[13px] font-semibold text-[var(--dash-ink,var(--ink))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink,var(--ink))] cursor-pointer"
              : "h-9 appearance-none rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] pl-3.5 pr-8 text-[13px] font-medium text-[var(--dash-ink,var(--ink))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink,var(--ink))] cursor-pointer"
          }
        >
          <option value="">City</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              City: {c}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--dash-ink,var(--ink))]"
          strokeWidth={2}
        />
      </div>

      {/* Rate dropdown pill */}
      <div className="relative">
        <select
          aria-label="Filter by rate unit"
          value={filters.rateUnit}
          onChange={(e) =>
            apply({
              rateUnit: e.target.value as ProviderFiltersState["rateUnit"],
            })
          }
          className={
            filters.rateUnit !== "ALL"
              ? "h-9 appearance-none rounded-full bg-[var(--dash-lime,var(--lime))] pl-3.5 pr-8 text-[13px] font-semibold text-[var(--dash-ink,var(--ink))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink,var(--ink))] cursor-pointer"
              : "h-9 appearance-none rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] pl-3.5 pr-8 text-[13px] font-medium text-[var(--dash-ink,var(--ink))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink,var(--ink))] cursor-pointer"
          }
        >
          <option value="ALL">Rate</option>
          <option value="MONTH">Per month</option>
          <option value="DAY">Per day</option>
          <option value="HOUR">Per hour</option>
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--dash-ink,var(--ink))]"
          strokeWidth={2}
        />
      </div>

      {/* Experience dropdown pill */}
      <div className="relative">
        <select
          aria-label="Filter by minimum experience"
          value={filters.minExp ?? ""}
          onChange={(e) =>
            apply({
              minExp: e.target.value ? Number(e.target.value) : undefined,
            })
          }
          className={
            filters.minExp !== undefined
              ? "h-9 appearance-none rounded-full bg-[var(--dash-lime,var(--lime))] pl-3.5 pr-8 text-[13px] font-semibold text-[var(--dash-ink,var(--ink))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink,var(--ink))] cursor-pointer"
              : "h-9 appearance-none rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] pl-3.5 pr-8 text-[13px] font-medium text-[var(--dash-ink,var(--ink))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink,var(--ink))] cursor-pointer"
          }
        >
          <option value="">Experience</option>
          <option value="1">1+ yrs exp</option>
          <option value="3">3+ yrs exp</option>
          <option value="5">5+ yrs exp</option>
          <option value="10">10+ yrs exp</option>
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--dash-ink,var(--ink))]"
          strokeWidth={2}
        />
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAll}
          className="px-2 py-1 text-[13px] font-medium text-[var(--dash-muted,var(--text-secondary))] hover:text-[var(--dash-ink,var(--ink))] cursor-pointer"
        >
          Clear all
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop & tablet horizontal chip bar */}
      <div className="hidden md:block">{chipBar}</div>

      {/* Mobile filter trigger + bottom sheet */}
      <div className="flex items-center justify-between gap-2 md:hidden">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="rounded-full"
          onClick={() => setSheetOpen(true)}
        >
          <SlidersHorizontal className="h-4 w-4" strokeWidth={1.75} />
          <span>Filters</span>
        </Button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-medium text-[var(--dash-muted,var(--text-secondary))] underline underline-offset-4"
          >
            Clear all
          </button>
        )}
      </div>

      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-end bg-ink/40 md:hidden"
            onClick={() => setSheetOpen(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-[24px] border-t border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] p-6 pb-8 space-y-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-[var(--dash-ink,var(--ink))]">
                  Filters
                </h2>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--dash-border,var(--border))] text-[var(--dash-ink,var(--ink))]"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
              {chipBar}
              <Button
                type="button"
                variant="default"
                className="w-full rounded-full"
                onClick={() => setSheetOpen(false)}
              >
                Show results
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
