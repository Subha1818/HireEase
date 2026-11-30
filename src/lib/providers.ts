import type { Prisma, ProviderType, RateUnit, VerificationStatus } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

export const PAGE_SIZE = 9;

export const SORT_OPTIONS = [
  { value: "verified", label: "Recommended" },
  { value: "top_rated", label: "Top rated" },
  { value: "exp_desc", label: "Experience: high to low" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "newest", label: "Newest" },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]["value"];

function toStringArray(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val
      .flatMap((v) => String(v).split(","))
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (typeof val === "string") {
    return val
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function firstString(val: unknown): string | undefined {
  if (Array.isArray(val)) return typeof val[0] === "string" ? val[0] : undefined;
  return typeof val === "string" ? val : undefined;
}

const rawFilterSchema = z.object({
  type: z.enum(["ALL", "DRIVER", "MAID"]).catch("ALL"),
  q: z.string().trim().max(100).catch(""),
  city: z.string().trim().max(80).catch(""),
  locality: z.string().trim().max(80).catch(""),
  rateUnit: z.enum(["ALL", "HOUR", "DAY", "MONTH"]).catch("ALL"),
  rateMin: z.coerce.number().int().min(0).max(200000).optional().catch(undefined),
  rateMax: z.coerce.number().int().min(0).max(200000).optional().catch(undefined),
  minExp: z.coerce.number().int().min(0).max(50).optional().catch(undefined),
  languages: z.array(z.string().trim().min(1)).catch([]),
  days: z.array(z.string().trim().min(1)).catch([]),
  transmission: z.array(z.string().trim().min(1)).catch([]),
  vehicleTypes: z.array(z.string().trim().min(1)).catch([]),
  services: z.array(z.string().trim().min(1)).catch([]),
  liveIn: z.enum(["ALL", "YES", "NO"]).catch("ALL"),
  ratingMin: z.enum(["ALL", "3", "4"]).catch("ALL"),
  verifiedOnly: z.boolean().catch(false),
  availableOnly: z.boolean().catch(false),
  sort: z
    .enum([
      "verified",
      "top_rated",
      "exp_desc",
      "price_asc",
      "price_desc",
      "newest",
    ])
    .catch("verified"),
  page: z.coerce.number().int().min(1).catch(1),
});

export type ProviderFiltersState = z.infer<typeof rawFilterSchema>;

export function parseProviderSearchParams(
  raw: Record<string, string | string[] | undefined>
): ProviderFiltersState {
  const rateMinRaw = firstString(raw.rateMin);
  const rateMaxRaw = firstString(raw.rateMax);
  const minExpRaw = firstString(raw.minExp);

  return rawFilterSchema.parse({
    type: firstString(raw.type) ?? "ALL",
    q: firstString(raw.q) ?? "",
    city: firstString(raw.city) ?? "",
    locality: firstString(raw.locality) ?? "",
    rateUnit: firstString(raw.rateUnit) ?? "ALL",
    rateMin: rateMinRaw ? rateMinRaw : undefined,
    rateMax: rateMaxRaw ? rateMaxRaw : undefined,
    minExp: minExpRaw ? minExpRaw : undefined,
    languages: toStringArray(raw.languages),
    days: toStringArray(raw.days),
    transmission: toStringArray(raw.transmission),
    vehicleTypes: toStringArray(raw.vehicleTypes),
    services: toStringArray(raw.services),
    liveIn: firstString(raw.liveIn) ?? "ALL",
    ratingMin: firstString(raw.ratingMin) ?? "ALL",
    verifiedOnly: firstString(raw.verifiedOnly) === "true",
    availableOnly: firstString(raw.availableOnly) === "true",
    sort: firstString(raw.sort) ?? "verified",
    page: firstString(raw.page) ?? 1,
  });
}

const publicProviderSelect = {
  id: true,
  type: true,
  headline: true,
  bio: true,
  experienceYears: true,
  rateAmount: true,
  rateUnit: true,
  city: true,
  locality: true,
  languages: true,
  availableDays: true,
  availableFrom: true,
  availableTo: true,
  isAvailable: true,
  licenseType: true,
  vehicleTypes: true,
  transmission: true,
  services: true,
  liveIn: true,
  verificationStatus: true,
  ratingAvg: true,
  ratingCount: true,
  createdAt: true,
  user: {
    select: {
      id: true,
      name: true,
      image: true,
    },
  },
} satisfies Prisma.ProviderProfileSelect;

export type PublicProvider = {
  id: string;
  type: ProviderType;
  headline: string;
  bio: string;
  experienceYears: number;
  rateAmount: number;
  rateUnit: RateUnit;
  city: string;
  locality: string;
  languages: string[];
  availableDays: string[];
  availableFrom: string;
  availableTo: string;
  isAvailable: boolean;
  licenseType: string | null;
  vehicleTypes: string[];
  transmission: string[];
  services: string[];
  liveIn: boolean | null;
  verificationStatus: VerificationStatus;
  ratingAvg: number;
  ratingCount: number;
  createdAt: Date;
  user: {
    id: string;
    name: string | null;
    image: string | null;
  };
};

export interface GetProvidersResult {
  items: PublicProvider[];
  totalCount: number;
  page: number;
  totalPages: number;
  filters: ProviderFiltersState;
}

export async function getProviders(
  rawParams: Record<string, string | string[] | undefined>
): Promise<GetProvidersResult> {
  const filters = parseProviderSearchParams(rawParams);

  const andConditions: Prisma.ProviderProfileWhereInput[] = [
    { verificationStatus: "VERIFIED" },
  ];

  if (filters.ratingMin === "3") {
    andConditions.push({ ratingAvg: { gte: 3 }, ratingCount: { gt: 0 } });
  } else if (filters.ratingMin === "4") {
    andConditions.push({ ratingAvg: { gte: 4 }, ratingCount: { gt: 0 } });
  }

  if (filters.type !== "ALL") {
    andConditions.push({ type: filters.type });
  }

  if (filters.q) {
    andConditions.push({
      OR: [
        { headline: { contains: filters.q, mode: "insensitive" } },
        { bio: { contains: filters.q, mode: "insensitive" } },
        { city: { contains: filters.q, mode: "insensitive" } },
        { locality: { contains: filters.q, mode: "insensitive" } },
        { user: { name: { contains: filters.q, mode: "insensitive" } } },
      ],
    });
  }

  if (filters.city) {
    andConditions.push({
      city: { equals: filters.city, mode: "insensitive" },
    });
  }

  if (filters.locality) {
    andConditions.push({
      locality: { contains: filters.locality, mode: "insensitive" },
    });
  }

  if (filters.rateUnit !== "ALL") {
    andConditions.push({ rateUnit: filters.rateUnit });
    if (filters.rateMin !== undefined || filters.rateMax !== undefined) {
      andConditions.push({
        rateAmount: {
          ...(filters.rateMin !== undefined ? { gte: filters.rateMin } : {}),
          ...(filters.rateMax !== undefined ? { lte: filters.rateMax } : {}),
        },
      });
    }
  }

  if (filters.minExp !== undefined && filters.minExp > 0) {
    andConditions.push({ experienceYears: { gte: filters.minExp } });
  }

  if (filters.languages.length > 0) {
    andConditions.push({ languages: { hasSome: filters.languages } });
  }

  if (filters.days.length > 0) {
    andConditions.push({ availableDays: { hasSome: filters.days } });
  }

  if (filters.type === "DRIVER") {
    if (filters.transmission.length > 0) {
      andConditions.push({ transmission: { hasSome: filters.transmission } });
    }
    if (filters.vehicleTypes.length > 0) {
      andConditions.push({ vehicleTypes: { hasSome: filters.vehicleTypes } });
    }
  }

  if (filters.type === "MAID") {
    if (filters.services.length > 0) {
      andConditions.push({ services: { hasSome: filters.services } });
    }
    if (filters.liveIn === "YES") {
      andConditions.push({ liveIn: true });
    } else if (filters.liveIn === "NO") {
      andConditions.push({ liveIn: false });
    }
  }

  if (filters.availableOnly) {
    andConditions.push({ isAvailable: true });
  }

  const where: Prisma.ProviderProfileWhereInput =
    andConditions.length > 0 ? { AND: andConditions } : {};

  let orderBy: Prisma.ProviderProfileOrderByWithRelationInput[];
  switch (filters.sort) {
    case "top_rated":
      orderBy = [
        { ratingAvg: "desc" },
        { ratingCount: "desc" },
        { createdAt: "desc" },
      ];
      break;
    case "exp_desc":
      orderBy = [{ experienceYears: "desc" }, { createdAt: "desc" }];
      break;
    case "price_asc":
      orderBy = [{ rateAmount: "asc" }, { createdAt: "desc" }];
      break;
    case "price_desc":
      orderBy = [{ rateAmount: "desc" }, { createdAt: "desc" }];
      break;
    case "newest":
      orderBy = [{ createdAt: "desc" }];
      break;
    case "verified":
    default:
      // With REJECTED excluded, desc orders VERIFIED before PENDING
      orderBy = [{ verificationStatus: "desc" }, { createdAt: "desc" }];
      break;
  }

  const totalCount = await prisma.providerProfile.count({ where });
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const safePage = Math.min(filters.page, totalPages);

  const items = await prisma.providerProfile.findMany({
    where,
    orderBy,
    skip: (safePage - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    select: publicProviderSelect,
  });

  return {
    items,
    totalCount,
    page: safePage,
    totalPages,
    filters: { ...filters, page: safePage },
  };
}

export async function getProviderById(
  id: string
): Promise<PublicProvider | null> {
  if (!id || id.length > 64) return null;

  return prisma.providerProfile.findUnique({
    where: { id },
    select: publicProviderSelect,
  });
}

export async function getFilterOptions(): Promise<{ cities: string[] }> {
  const rows = await prisma.providerProfile.findMany({
    where: {
      verificationStatus: "VERIFIED",
    },
    distinct: ["city"],
    select: { city: true },
    orderBy: { city: "asc" },
  });

  return {
    cities: rows.map((r) => r.city),
  };
}
