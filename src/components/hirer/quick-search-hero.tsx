"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Car, Home, MapPin, Search } from "lucide-react";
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
    <div className="rounded-[24px] bg-ink p-6 text-white sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl space-y-2">
          <h2 className="font-display text-2xl font-extrabold text-lime sm:text-3xl">
            Who do you need today?
          </h2>
          <p className="text-sm font-medium text-white/80">
            Search verified drivers and maids in your city, check rates, and
            send a request.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link href={buildProviderHref({ ...baseFilters, type: "DRIVER" })}>
            <Button variant="accent" size="sm">
              <Car className="h-4 w-4" strokeWidth={1.75} />
              <span>Drivers</span>
            </Button>
          </Link>
          <Link href={buildProviderHref({ ...baseFilters, type: "MAID" })}>
            <Button variant="secondary" size="sm">
              <Home className="h-4 w-4" strokeWidth={1.75} />
              <span>Maids</span>
            </Button>
          </Link>
        </div>
      </div>

      <form
        onSubmit={handleSearch}
        className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-12"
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
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            strokeWidth={1.75}
          />
          <Input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city (e.g. Bengaluru, Kolkata)"
            className="pl-10"
          />
        </div>

        <div className="sm:col-span-3">
          <Button type="submit" variant="accent" className="w-full">
            <Search className="h-4 w-4" strokeWidth={2} />
            <span>Search</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-[3px]" strokeWidth={2} />
          </Button>
        </div>
      </form>
    </div>
  );
}
