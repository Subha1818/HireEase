"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Search } from "lucide-react";
import type { ProviderFiltersState } from "@/lib/providers";
import { buildProviderHref } from "@/lib/provider-url";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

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
  const [type, setType] = useState<"ALL" | "DRIVER" | "MAID">("ALL");
  const [city, setCity] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(
      buildProviderHref({
        ...baseFilters,
        type,
        city: city.trim(),
      })
    );
  }

  return (
    <div className="rounded-[14px] bg-ink p-6 text-white">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-lime sm:text-2xl">
          Who do you need today?
        </h2>
        <p className="text-sm text-white/80">
          Search verified drivers and maids in your city, check rates, and send
          a request.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-12"
      >
        <div className="sm:col-span-4">
          <Select
            aria-label="Service type"
            value={type}
            onChange={(e) =>
              setType(e.target.value as "ALL" | "DRIVER" | "MAID")
            }
          >
            <option value="ALL">Drivers &amp; Maids</option>
            <option value="DRIVER">Drivers only</option>
            <option value="MAID">Maids only</option>
          </Select>
        </div>

        <div className="relative sm:col-span-5">
          <MapPin
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
            strokeWidth={1.75}
          />
          <Input
            aria-label="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city (e.g. Bengaluru)"
            className="pl-10"
          />
        </div>

        <div className="sm:col-span-3">
          <Button type="submit" variant="accent" className="w-full">
            <Search className="h-4 w-4" strokeWidth={2} />
            <span>Search</span>
          </Button>
        </div>
      </form>
    </div>
  );
}
