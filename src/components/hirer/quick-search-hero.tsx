"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ProviderFiltersState } from "@/lib/providers";
import { buildProviderHref } from "@/lib/provider-url";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const baseFilters: ProviderFiltersState = {
  type: "ALL",
  q: "",
  city: "",
  locality: "",
  rateUnit: "ALL",
  rateMin: undefined,
  rateMax: undefined,
  minExp: undefined,
  languages: [],
  days: [],
  transmission: [],
  vehicleTypes: [],
  services: [],
  liveIn: "ALL",
  ratingMin: "ALL",
  verifiedOnly: false,
  availableOnly: false,
  sort: "verified",
  page: 1,
};

export function QuickSearchHero() {
  const router = useRouter();
  const [city, setCity] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(
      buildProviderHref({
        ...baseFilters,
        city: city.trim(),
      })
    );
  }

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center"
    >
      <Input
        aria-label="Search city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Search city, e.g. Bengaluru"
        className="h-10 rounded-full border-[var(--dash-border)] bg-[var(--dash-surface)] px-4 text-sm sm:min-w-[220px]"
      />
      <Button
        type="submit"
        variant="accent"
        className="min-h-[40px] shrink-0 rounded-full px-5 font-semibold"
      >
        Find someone
      </Button>
    </form>
  );
}
