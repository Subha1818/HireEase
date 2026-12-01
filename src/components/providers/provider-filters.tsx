"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { SORT_OPTIONS, type ProviderFiltersState } from "@/lib/providers";
import { buildProviderHref } from "@/lib/provider-url";
import {
  DAY_OPTIONS,
  LANGUAGE_OPTIONS,
  MAID_SERVICE_OPTIONS,
  TRANSMISSION_OPTIONS,
  VEHICLE_TYPE_OPTIONS,
} from "@/lib/validations/provider-profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";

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
  const [mobileOpen, setMobileOpen] = useState(false);

  const [searchText, setSearchText] = useState(filters.q);
  const [prevQ, setPrevQ] = useState(filters.q);
  if (filters.q !== prevQ) {
    setPrevQ(filters.q);
    setSearchText(filters.q);
  }

  const [localityText, setLocalityText] = useState(filters.locality);
  const [prevLocality, setPrevLocality] = useState(filters.locality);
  if (filters.locality !== prevLocality) {
    setPrevLocality(filters.locality);
    setLocalityText(filters.locality);
  }

  const [rateMinText, setRateMinText] = useState(
    filters.rateMin !== undefined ? String(filters.rateMin) : ""
  );
  const [rateMaxText, setRateMaxText] = useState(
    filters.rateMax !== undefined ? String(filters.rateMax) : ""
  );
  const [prevRateMin, setPrevRateMin] = useState(filters.rateMin);
  const [prevRateMax, setPrevRateMax] = useState(filters.rateMax);
  if (filters.rateMin !== prevRateMin || filters.rateMax !== prevRateMax) {
    setPrevRateMin(filters.rateMin);
    setPrevRateMax(filters.rateMax);
    setRateMinText(filters.rateMin !== undefined ? String(filters.rateMin) : "");
    setRateMaxText(filters.rateMax !== undefined ? String(filters.rateMax) : "");
  }

  function apply(patch: Partial<ProviderFiltersState>) {
    const next: ProviderFiltersState = {
      ...filters,
      ...patch,
      page: 1,
    };
    router.push(buildProviderHref(next));
  }

  // Debounce text search (400ms)
  useEffect(() => {
    if (searchText === filters.q) return;
    const timer = setTimeout(() => {
      router.push(buildProviderHref({ ...filters, q: searchText.trim(), page: 1 }));
    }, 400);
    return () => clearTimeout(timer);
  }, [searchText, filters, router]);

  // Debounce locality search (400ms)
  useEffect(() => {
    if (localityText === filters.locality) return;
    const timer = setTimeout(() => {
      router.push(
        buildProviderHref({ ...filters, locality: localityText.trim(), page: 1 })
      );
    }, 400);
    return () => clearTimeout(timer);
  }, [localityText, filters, router]);

  function applyRateRange(minStr: string, maxStr: string) {
    const minVal = minStr.trim() ? Number(minStr) : undefined;
    const maxVal = maxStr.trim() ? Number(maxStr) : undefined;
    apply({
      rateMin: Number.isFinite(minVal) ? minVal : undefined,
      rateMax: Number.isFinite(maxVal) ? maxVal : undefined,
    });
  }

  const filterFormContent = (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="filter-q">Search</Label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink"
            strokeWidth={2}
          />
          <Input
            id="filter-q"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Name, locality, skill..."
            className="pl-9"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="filter-sort">Sort by</Label>
        <Select
          id="filter-sort"
          value={filters.sort}
          onChange={(e) =>
            apply({ sort: e.target.value as ProviderFiltersState["sort"] })
          }
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>
      </div>

      <div className="space-y-3 border-t border-border pt-4">
        <label className="flex cursor-pointer items-center justify-between gap-3">
          <span className="text-sm font-bold text-ink">Verified only</span>
          <input
            type="checkbox"
            checked={filters.verifiedOnly}
            onChange={(e) => apply({ verifiedOnly: e.target.checked })}
            className="h-4 w-4 accent-ink cursor-pointer"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between gap-3">
          <span className="text-sm font-bold text-ink">Available now</span>
          <input
            type="checkbox"
            checked={filters.availableOnly}
            onChange={(e) => apply({ availableOnly: e.target.checked })}
            className="h-4 w-4 accent-ink cursor-pointer"
          />
        </label>
      </div>

      <div className="space-y-3 border-t border-border pt-4">
        <div className="space-y-2">
          <Label htmlFor="filter-city">City</Label>
          <Select
            id="filter-city"
            value={filters.city}
            onChange={(e) => apply({ city: e.target.value })}
          >
            <option value="">All cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="filter-locality">Locality</Label>
          <Input
            id="filter-locality"
            value={localityText}
            onChange={(e) => setLocalityText(e.target.value)}
            placeholder="e.g. Indiranagar"
          />
        </div>
      </div>

      <div className="space-y-3 border-t border-border pt-4">
        <div className="space-y-2">
          <Label htmlFor="filter-rate-unit">Rate unit</Label>
          <Select
            id="filter-rate-unit"
            value={filters.rateUnit}
            onChange={(e) => {
              const unit = e.target.value as ProviderFiltersState["rateUnit"];
              apply({
                rateUnit: unit,
                rateMin: unit === "ALL" ? undefined : filters.rateMin,
                rateMax: unit === "ALL" ? undefined : filters.rateMax,
              });
            }}
          >
            <option value="ALL">Any unit</option>
            <option value="HOUR">Per hour</option>
            <option value="DAY">Per day</option>
            <option value="MONTH">Per month</option>
          </Select>
        </div>

        {filters.rateUnit !== "ALL" && (
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label htmlFor="filter-rate-min" className="text-xs">
                Min (₹)
              </Label>
              <Input
                id="filter-rate-min"
                type="number"
                min={0}
                value={rateMinText}
                onChange={(e) => setRateMinText(e.target.value)}
                onBlur={() => applyRateRange(rateMinText, rateMaxText)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") applyRateRange(rateMinText, rateMaxText);
                }}
                placeholder="0"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="filter-rate-max" className="text-xs">
                Max (₹)
              </Label>
              <Input
                id="filter-rate-max"
                type="number"
                min={0}
                value={rateMaxText}
                onChange={(e) => setRateMaxText(e.target.value)}
                onBlur={() => applyRateRange(rateMinText, rateMaxText)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") applyRateRange(rateMinText, rateMaxText);
                }}
                placeholder="30000"
              />
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2 border-t border-border pt-4">
        <Label htmlFor="filter-min-exp">Minimum experience (years)</Label>
        <Select
          id="filter-min-exp"
          value={filters.minExp !== undefined ? String(filters.minExp) : ""}
          onChange={(e) =>
            apply({ minExp: e.target.value ? Number(e.target.value) : undefined })
          }
        >
          <option value="">Any experience</option>
          <option value="1">1+ years</option>
          <option value="3">3+ years</option>
          <option value="5">5+ years</option>
          <option value="8">8+ years</option>
          <option value="10">10+ years</option>
        </Select>
      </div>

      <div className="space-y-2 border-t border-border pt-4">
        <Label htmlFor="filter-rating-min">Minimum rating</Label>
        <Select
          id="filter-rating-min"
          value={filters.ratingMin}
          onChange={(e) =>
            apply({
              ratingMin: e.target.value as ProviderFiltersState["ratingMin"],
            })
          }
        >
          <option value="ALL">Any rating</option>
          <option value="3">3+ stars</option>
          <option value="4">4+ stars</option>
        </Select>
      </div>

      <div className="space-y-2 border-t border-border pt-4">
        <Label>Languages</Label>
        <div className="flex flex-wrap gap-1.5">
          {LANGUAGE_OPTIONS.map((lang) => {
            const active = filters.languages.includes(lang);
            return (
              <button
                key={lang}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  apply({ languages: toggleItem(filters.languages, lang) })
                }
                className={cn(
                  "rounded-full border border-border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer",
                  active ? "bg-lime text-ink" : "bg-white text-ink hover:bg-canvas"
                )}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2 border-t border-border pt-4">
        <Label>Available on day</Label>
        <div className="flex flex-wrap gap-1.5">
          {DAY_OPTIONS.map((day) => {
            const active = filters.days.includes(day.value);
            return (
              <button
                key={day.value}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  apply({ days: toggleItem(filters.days, day.value) })
                }
                className={cn(
                  "rounded-full border border-border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer",
                  active ? "bg-lime text-ink" : "bg-white text-ink hover:bg-canvas"
                )}
              >
                {day.label}
              </button>
            );
          })}
        </div>
      </div>

      {filters.type === "DRIVER" && (
        <div className="space-y-4 border-t border-border pt-4">
          <div className="space-y-2">
            <Label>Transmission</Label>
            <div className="flex flex-wrap gap-1.5">
              {TRANSMISSION_OPTIONS.map((t) => {
                const active = filters.transmission.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      apply({
                        transmission: toggleItem(filters.transmission, t),
                      })
                    }
                    className={cn(
                      "rounded-full border border-border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer",
                      active ? "bg-canvas text-ink" : "bg-white text-ink hover:bg-canvas"
                    )}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Vehicle types</Label>
            <div className="flex flex-wrap gap-1.5">
              {VEHICLE_TYPE_OPTIONS.map((v) => {
                const active = filters.vehicleTypes.includes(v);
                return (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      apply({
                        vehicleTypes: toggleItem(filters.vehicleTypes, v),
                      })
                    }
                    className={cn(
                      "rounded-full border border-border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer",
                      active
                        ? "bg-danger-soft text-danger"
                        : "bg-white text-ink hover:bg-canvas"
                    )}
                  >
                    {v}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {filters.type === "MAID" && (
        <div className="space-y-4 border-t border-border pt-4">
          <div className="space-y-2">
            <Label>Services</Label>
            <div className="flex flex-wrap gap-1.5">
              {MAID_SERVICE_OPTIONS.map((svc) => {
                const active = filters.services.includes(svc);
                return (
                  <button
                    key={svc}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      apply({ services: toggleItem(filters.services, svc) })
                    }
                    className={cn(
                      "rounded-full border border-border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer",
                      active
                        ? "bg-lime text-ink"
                        : "bg-white text-ink hover:bg-canvas"
                    )}
                  >
                    {svc}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="filter-livein">Live-in preference</Label>
            <Select
              id="filter-livein"
              value={filters.liveIn}
              onChange={(e) =>
                apply({
                  liveIn: e.target.value as ProviderFiltersState["liveIn"],
                })
              }
            >
              <option value="ALL">Any</option>
              <option value="YES">Live-in only</option>
              <option value="NO">Day visits only</option>
            </Select>
          </div>
        </div>
      )}

      <div className="border-t border-border pt-4">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="w-full"
          onClick={() => {
            router.push("/providers");
            setMobileOpen(false);
          }}
        >
          Clear all filters
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile filter drawer trigger */}
      <div className="lg:hidden">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => setMobileOpen(true)}
        >
          <SlidersHorizontal className="h-4 w-4" strokeWidth={2} />
          <span>Filters &amp; Sort</span>
        </Button>
      </div>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-ink/40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Provider filters"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="h-full w-full max-w-sm overflow-y-auto border-l border-border bg-canvas p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between border-b border-border pb-3">
              <h2 className="font-semibold text-lg font-extrabold text-ink">
                Filters
              </h2>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close filters"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white text-ink cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
            {filterFormContent}
          </div>
        </div>
      )}

      {/* Desktop sticky sidebar */}
      <aside className="hidden lg:sticky lg:top-24 lg:block">
        <div className="rounded-[20px] border border-border bg-card p-5">
          <h2 className="mb-4 border-b border-border pb-3 text-base font-semibold text-foreground">
            Filters
          </h2>
          {filterFormContent}
        </div>
      </aside>
    </>
  );
}
