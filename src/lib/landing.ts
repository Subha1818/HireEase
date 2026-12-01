import { prisma } from "@/lib/prisma";
import { getProviders, type PublicProvider } from "@/lib/providers";

export interface LandingData {
  verifiedDriversCount: number;
  verifiedMaidsCount: number;
  totalVerifiedCount: number;
  citiesCount: number;
  completedBookingsCount: number;
  topRatedProviders: PublicProvider[];
}

export async function getLandingData(): Promise<LandingData> {
  try {
    const [
      verifiedDriversCount,
      verifiedMaidsCount,
      distinctCities,
      completedBookingsCount,
      providersResult,
    ] = await Promise.all([
      prisma.providerProfile.count({
        where: { verificationStatus: "VERIFIED", type: "DRIVER" },
      }),
      prisma.providerProfile.count({
        where: { verificationStatus: "VERIFIED", type: "MAID" },
      }),
      prisma.providerProfile.findMany({
        where: { verificationStatus: "VERIFIED" },
        distinct: ["city"],
        select: { city: true },
      }),
      prisma.booking.count({
        where: { status: "COMPLETED" },
      }),
      getProviders({ sort: "top_rated", page: "1" }),
    ]);

    return {
      verifiedDriversCount,
      verifiedMaidsCount,
      totalVerifiedCount: verifiedDriversCount + verifiedMaidsCount,
      citiesCount: distinctCities.length,
      completedBookingsCount,
      topRatedProviders: providersResult.items.slice(0, 6),
    };
  } catch (error) {
    console.error("Failed to load landing data:", error);
    return {
      verifiedDriversCount: 0,
      verifiedMaidsCount: 0,
      totalVerifiedCount: 0,
      citiesCount: 0,
      completedBookingsCount: 0,
      topRatedProviders: [],
    };
  }
}
