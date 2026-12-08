import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { SetPasswordCard } from "@/components/auth/set-password-card";
import { SignOutCard } from "@/components/auth/sign-out-card";
import { HirerProfileForm } from "@/components/hirer/hirer-profile-form";
import { PageHeader } from "@/components/layout/page-header";
import { ProfileView } from "@/components/provider/profile-view";
import { VerificationStatusBanner } from "@/components/provider/verification-status-banner";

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
      passwordHash: true,
      onboardingComplete: true,
      providerProfile: true,
    },
  });

  if (!user || !user.onboardingComplete) {
    redirect("/onboarding");
  }

  if (user.role === "PROVIDER") {
    return (
      <div className="space-y-6">
        <PageHeader
          title="My profile"
          description="Manage your public listing, rates, schedule, and service details."
        />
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
        <SetPasswordCard hasPassword={Boolean(user.passwordHash)} />
        <SignOutCard />
      </div>
    );
  }

  if (user.role === "HIRER") {
    return (
      <div className="space-y-6">
        <PageHeader
          title="My profile"
          description="Update your contact details and default service address for faster bookings."
        />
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
        <SetPasswordCard hasPassword={Boolean(user.passwordHash)} />
        <SignOutCard />
      </div>
    );
  }

  redirect("/dashboard/overview");
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="hx-skeleton h-16 w-64 rounded-2xl" />
          <div className="hx-skeleton h-80 rounded-[20px]" />
        </div>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}
