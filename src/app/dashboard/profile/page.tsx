import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { HirerProfileForm } from "@/components/hirer/hirer-profile-form";
import { ProfileView } from "@/components/provider/profile-view";
import { VerificationStatusBanner } from "@/components/provider/verification-status-banner";
import { Card } from "@/components/ui/card";

async function ProfileContent() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      image: true,
      phone: true,
      city: true,
      defaultAddress: true,
      role: true,
      onboardingComplete: true,
      providerProfile: true,
    },
  });

  if (!user || !user.onboardingComplete) {
    redirect("/onboarding");
  }

  if (user.role === "PROVIDER") {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {user.providerProfile && (
          <VerificationStatusBanner
            status={user.providerProfile.verificationStatus}
            rejectionReason={user.providerProfile.rejectionReason}
          />
        )}
        <ProfileView
          profile={user.providerProfile}
          userName={user.name}
          userImage={user.image}
          userCity={user.city}
        />
      </div>
    );
  }

  if (user.role === "HIRER") {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <HirerProfileForm
          initialData={{
            name: user.name ?? "",
            email: user.email,
            image: user.image,
            phone: user.phone ?? "",
            city: user.city ?? "",
            defaultAddress: user.defaultAddress ?? "",
          }}
        />
      </div>
    );
  }

  redirect("/dashboard/overview");
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Card className="p-8 text-sm font-medium text-muted-foreground">
            Loading your profile...
          </Card>
        </div>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}
