import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { Car, Home, MapPin } from "lucide-react";
import { auth } from "@/auth";
import { getActiveBookingForHirerAndProvider } from "@/lib/bookings";
import { prisma } from "@/lib/prisma";
import { getProviderById } from "@/lib/providers";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { BookingRequestForm } from "@/components/bookings/booking-request-form";
import { VerificationBadge } from "@/components/providers/verification-badge";
import { Avatar } from "@/components/ui/avatar";
import { BackButton } from "@/components/ui/back-button";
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
    select: {
      id: true,
      role: true,
      onboardingComplete: true,
      city: true,
      defaultAddress: true,
    },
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
      <BackButton
        fallbackHref={`/providers/${provider.id}`}
        label="Back to provider profile"
      />

      <Card className="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <Avatar src={provider.user.image} name={displayName} size="md" />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-semibold text-xl font-bold text-ink">
                  {displayName}
                </h1>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-xs font-bold ${
                    isDriver ? "bg-danger-soft text-danger" : "bg-surface text-ink"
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
              <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-ink" strokeWidth={2} />
                {provider.locality}, {provider.city}
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="font-semibold text-lg font-extrabold text-ink">
              ₹{provider.rateAmount.toLocaleString("en-IN")}
            </p>
            <p className="text-xs font-semibold text-muted-foreground">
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
        defaultAddress={user.defaultAddress ?? ""}
      />
    </div>
  );
}

export default function RequestHirePage({ params }: RequestPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <Card className="p-8 text-sm font-medium text-muted-foreground">
            Loading hire request form...
          </Card>
        </div>
      }
    >
      <RequestPageContent params={params} />
    </Suspense>
  );
}
