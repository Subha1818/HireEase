import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getProviderReviews, getReviewsForProviderDashboard } from "@/lib/reviews";
import { PageHeader } from "@/components/layout/page-header";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { EmptyState } from "@/components/providers/empty-state";
import { RatingBreakdown } from "@/components/reviews/rating-breakdown";
import { ReviewCard } from "@/components/reviews/review-card";
import { Card } from "@/components/ui/card";

async function ProviderReviewsContent() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      role: true,
      onboardingComplete: true,
      providerProfile: { select: { id: true } },
    },
  });

  if (!user || !user.onboardingComplete) {
    redirect("/onboarding");
  }

  if (user.role !== "PROVIDER") {
    redirect("/dashboard/overview");
  }

  const data = await getReviewsForProviderDashboard(user.id);
  const breakdownData = user.providerProfile
    ? await getProviderReviews(user.providerProfile.id, 1)
    : { breakdown: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as Record<1 | 2 | 3 | 4 | 5, number> };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reviews & ratings"
        description="See what families shared about your work and post one reply per review."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <RatingBreakdown
              ratingAvg={data.ratingAvg}
              ratingCount={data.ratingCount}
              breakdown={breakdownData.breakdown}
            />
          </div>
        </div>

        <div className="lg:col-span-8">
          {data.items.length === 0 ? (
            <EmptyState
              title="No reviews yet"
              description="Reviews from completed bookings will appear here."
            />
          ) : (
            <Stagger className="space-y-4">
              {data.items.map((review, index) => (
                <StaggerItem key={review.id} index={index}>
                  <ReviewCard review={review} canReply />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProviderReviewsPage() {
  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="h-56 hx-skeleton lg:col-span-4" />
          <div className="space-y-4 lg:col-span-8">
            <Card className="h-32 hx-skeleton" />
            <Card className="h-32 hx-skeleton" />
          </div>
        </div>
      }
    >
      <ProviderReviewsContent />
    </Suspense>
  );
}
