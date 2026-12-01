import type { Metadata } from "next";
import { getLandingData } from "@/lib/landing";
import { CoverReveal } from "@/components/landing/cover-reveal";
import { Faq } from "@/components/landing/faq";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { ProviderCta } from "@/components/landing/provider-cta";
import { Services } from "@/components/landing/services";
import { TopRated } from "@/components/landing/top-rated";
import { Trust } from "@/components/landing/trust";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "HireEase | Hire trusted drivers and maids",
  description:
    "Find verified personal drivers and domestic helpers in your city. Clear rates, weekly schedules, and direct contact after acceptance.",
  openGraph: {
    title: "HireEase | Hire trusted drivers and maids",
    description:
      "Find verified personal drivers and domestic helpers in your city. Clear rates, weekly schedules, and direct contact after acceptance.",
  },
};

export default async function HomePage() {
  const data = await getLandingData();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <CoverReveal hero={<Hero />}>
          <Services
            driversCount={data.verifiedDriversCount}
            maidsCount={data.verifiedMaidsCount}
          />
          <HowItWorks />
          <TopRated
            providers={data.topRatedProviders}
            totalVerifiedCount={data.totalVerifiedCount}
            citiesCount={data.citiesCount}
            completedBookingsCount={data.completedBookingsCount}
          />
          <Trust />
          <ProviderCta />
          <Faq />
        </CoverReveal>
      </main>
      <Footer />
    </div>
  );
}
