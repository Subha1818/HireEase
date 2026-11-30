import type { PendulumOptions } from "@/lib/pendulum/engine";
import type { ProviderFiltersState } from "@/lib/providers";
import { buildProviderHref } from "@/lib/provider-url";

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

export const DRIVER_HREF = buildProviderHref({
  ...baseFilters,
  type: "DRIVER",
});

export const MAID_HREF = buildProviderHref({
  ...baseFilters,
  type: "MAID",
});

export const COOK_HREF = buildProviderHref({
  ...baseFilters,
  type: "MAID",
  services: ["Cooking"],
});

export type HeroConfig = PendulumOptions & {
  tagline: string;
};

export const HERO: HeroConfig = {
  questions: [
    { text: "Need a driver?", link: DRIVER_HREF },
    { text: "Need a maid?", link: MAID_HREF },
    { text: "Need a cook?", link: COOK_HREF },
    { text: "Running late?", link: DRIVER_HREF },
    { text: "Need home help?", link: MAID_HREF },
  ],
  answer: "We got you.",
  answerLink: "/providers",
  colors: {
    bg: "#C6FF3D",
    ink: "#4A6300",
    paper: "#0F1400",
    tile: "#0F1400",
    bg2: "#0F1400",
  },
  wipe: true,
  speed: 1,
  tileScale: 1,
  uppercase: true,
  letters: "",
  logo: "/brand/hireease-mark.svg",
  tagline: "Verified drivers and maids · Book in minutes",
};
