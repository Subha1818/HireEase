import type { ProviderFiltersState } from "@/lib/providers";

export function buildProviderSearchParams(
  state: ProviderFiltersState
): URLSearchParams {
  const params = new URLSearchParams();

  if (state.type !== "ALL") params.set("type", state.type);
  if (state.q) params.set("q", state.q);
  if (state.city) params.set("city", state.city);
  if (state.locality) params.set("locality", state.locality);
  if (state.rateUnit !== "ALL") {
    params.set("rateUnit", state.rateUnit);
    if (state.rateMin !== undefined) params.set("rateMin", String(state.rateMin));
    if (state.rateMax !== undefined) params.set("rateMax", String(state.rateMax));
  }
  if (state.minExp !== undefined && state.minExp > 0) {
    params.set("minExp", String(state.minExp));
  }
  if (state.languages.length > 0) {
    params.set("languages", state.languages.join(","));
  }
  if (state.days.length > 0) {
    params.set("days", state.days.join(","));
  }
  if (state.type === "DRIVER") {
    if (state.transmission.length > 0) {
      params.set("transmission", state.transmission.join(","));
    }
    if (state.vehicleTypes.length > 0) {
      params.set("vehicleTypes", state.vehicleTypes.join(","));
    }
  }
  if (state.type === "MAID") {
    if (state.services.length > 0) {
      params.set("services", state.services.join(","));
    }
    if (state.liveIn !== "ALL") {
      params.set("liveIn", state.liveIn);
    }
  }
  if (state.ratingMin !== "ALL") params.set("ratingMin", state.ratingMin);
  if (state.verifiedOnly) params.set("verifiedOnly", "true");
  if (state.availableOnly) params.set("availableOnly", "true");
  if (state.sort !== "verified") params.set("sort", state.sort);
  if (state.page > 1) params.set("page", String(state.page));

  return params;
}

export function buildProviderHref(state: ProviderFiltersState): string {
  const qs = buildProviderSearchParams(state).toString();
  return qs ? `/providers?${qs}` : "/providers";
}
