import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Car, Home, MapPin } from "lucide-react";
import { auth } from "@/auth";
import { getActiveBookingForHirerAndProvider } from "@/lib/bookings";
import { prisma } from "@/lib/prisma";
import { getProviderById } from "@/lib/providers";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { BookingRequestForm } from "@/components/bookings/booking-request-form";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { VerificationBadge } from "@/components/providers/verification-badge";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";

interface RequestPageProps {
  params: Promise<{ id: string }>;
}

async function RequestPageContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();

  if (!session?.user?.id) {
    redirect(`/login?callbackUrl=${encodeURIComponent(`/providers/${id}/request`)}`);
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, role: true, onboardingComplete: true, city: true },
  });

  if (!user || !user.onboardingComplete) {
    redirect("/onboarding");
  }

  if (user.role !== "HIRER") {
    redirect(`/providers/${id}`);
  }

  const provider = await getProviderById(id);
  if (!provider || provider.verificationStatus === "REJECTED") {
    notFound();
  }

  if (!provider.isAvailable) {
    redirect(`/providers/${id}`);
  }

  const activeBooking = await getActiveBookingForHirerAndProvider(
    user.id,
    provider.id
  );
  if (activeBooking) {
    redirect(`/dashboard/bookings/${activeBooking.id}`);
  }

  const isDriver = provider.type === "DRIVER";
  const displayName = provider.user.name ?? "Service Provider";

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href={`/providers/${provider.id}`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2} />
        <span>Back to provider profile</span>
      </Link>

      <Card className="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <Avatar src={provider.user.image} name={displayName} size="md" />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-heading text-xl font-bold text-ink">
                  {displayName}
                </h1>
                <span
                  className={`inline-flex items-center gap-1 rounded-[6px] border-2 border-ink px-2 py-0.5 text-xs font-bold ${
                    isDriver ? "bg-tomato text-white" : "bg-sky text-ink"
                  }`}
                >
                  {isDriver ? (
                    <Car className="h-3 w-3" strokeWidth={2} />
                  ) : (
                    <Home className="h-3 w-3" strokeWidth={2} />
                  )}
                  {isDriver ? "Driver" : "Maid"}
                </span>
                <VerificationBadge status={provider.verificationStatus} />
              </div>
              <p className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-ink" strokeWidth={2} />
                {provider.locality}, {provider.city}
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="font-heading text-lg font-extrabold text-ink">
              ₹{provider.rateAmount.toLocaleString("en-IN")}
            </p>
            <p className="text-xs font-semibold text-ink-muted">
              {RATE_UNIT_LABELS[provider.rateUnit]}
            </p>
          </div>
        </div>
      </Card>

      <BookingRequestForm
        providerProfileId={provider.id}
        providerAvailableDays={provider.availableDays}
        providerFrom={provider.availableFrom}
        providerTo={provider.availableTo}
        rateAmount={provider.rateAmount}
        rateUnit={provider.rateUnit}
        defaultCity={user.city ?? provider.city}
      />
    </div>
  );
}

export default function RequestHirePage({ params }: RequestPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
              <Card className="p-8 text-sm font-medium text-ink-muted">
                Loading hire request form...
              </Card>
            </div>
          }
        >
          <RequestPageContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
