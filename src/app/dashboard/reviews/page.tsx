import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Star } from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getReviewsForProviderDashboard } from "@/lib/reviews";
import { ReviewCard } from "@/components/reviews/review-card";
import { Card } from "@/components/ui/card";

async function ProviderReviewsContent() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, role: true, onboardingComplete: true },
  });

  if (!user || !user.onboardingComplete) {
    redirect("/onboarding");
  }

  if (user.role !== "PROVIDER") {
    redirect("/dashboard/overview");
  }

  const data = await getReviewsForProviderDashboard(user.id);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-semibold text-3xl font-extrabold text-ink">
            Reviews &amp; ratings
          </h2>
          <p className="mt-1 text-sm font-medium text-muted-foreground">
            See what families shared about your work and post one reply per
            review.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-border bg-lime px-4 py-2.5">
          <Star className="h-5 w-5 fill-white text-ink" strokeWidth={2} />
          <span className="font-semibold text-xl font-extrabold text-ink">
            {data.ratingCount > 0 ? data.ratingAvg.toFixed(1) : "New"}
          </span>
          <span className="text-xs font-bold text-ink">
            ({data.ratingCount} {data.ratingCount === 1 ? "review" : "reviews"})
          </span>
        </div>
      </div>

      {data.items.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="font-semibold text-lg font-bold text-ink">
            No reviews yet
          </p>
          <p className="mt-1 text-sm font-medium text-muted-foreground">
            Reviews from completed bookings will appear here.
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {data.items.map((review) => (
            <ReviewCard key={review.id} review={review} canReply />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProviderReviewsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Card className="p-8 text-sm font-medium text-muted-foreground">
            Loading reviews...
          </Card>
        </div>
      }
    >
      <ProviderReviewsContent />
    </Suspense>
  );
}
