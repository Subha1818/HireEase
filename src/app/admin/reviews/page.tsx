import { Suspense } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { getAdminReviews } from "@/lib/admin";
import { ReviewModerationButton } from "@/components/admin/review-moderation-button";
import { StarRating } from "@/components/reviews/star-rating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface AdminReviewsPageProps {
  searchParams: Promise<{ visibility?: string; q?: string }>;
}

function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(d));
}

async function AdminReviewsContent({
  searchParams,
}: {
  searchParams: Promise<{ visibility?: string; q?: string }>;
}) {
  const params = await searchParams;
  const visibility =
    params.visibility === "visible" || params.visibility === "hidden"
      ? params.visibility
      : "all";
  const q = params.q?.trim() ?? "";

  const reviews = await getAdminReviews(visibility, q);

  const tabs = [
    { key: "all", label: "All" },
    { key: "visible", label: "Visible" },
    { key: "hidden", label: "Hidden" },
  ] as const;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <Link
              key={tab.key}
              href={`/admin/reviews?visibility=${tab.key}${
                q ? `&q=${encodeURIComponent(q)}` : ""
              }`}
              className={cn(
                "rounded-2xl border border-border px-4 py-2 text-sm font-bold transition-colors",
                visibility === tab.key
                  ? "bg-lime text-ink"
                  : "bg-white text-ink hover:bg-surface"
              )}
            >
              {tab.label}
            </Link>
          ))}
        </div>

        <form method="GET" className="flex items-center gap-2">
          <input type="hidden" name="visibility" value={visibility} />
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink"
              strokeWidth={2}
            />
            <Input
              name="q"
              defaultValue={q}
              placeholder="Search review, hirer, provider..."
              className="w-60 pl-9"
            />
          </div>
          <Button type="submit" size="sm" variant="secondary">
            Search
          </Button>
        </form>
      </div>

      {reviews.length === 0 ? (
        <Card className="p-8 text-center text-sm font-medium text-muted-foreground">
          No reviews match your filter.
        </Card>
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <Card key={rev.id} className="space-y-3 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <StarRating value={rev.rating} size="sm" />
                    {rev.isHidden && <Badge variant="danger">Hidden</Badge>}
                    <span className="text-xs font-bold text-muted-foreground">
                      {formatDate(rev.createdAt)}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-muted-foreground">
                    By{" "}
                    <span className="text-ink">
                      {rev.hirer.name ?? rev.hirer.email}
                    </span>{" "}
                    for{" "}
                    <Link
                      href={`/admin/providers/${rev.providerProfile.id}`}
                      className="text-ink underline underline-offset-4 hover:text-danger"
                    >
                      {rev.providerProfile.user.name ?? "Provider"}
                    </Link>
                  </p>
                </div>

                <ReviewModerationButton
                  reviewId={rev.id}
                  isHidden={rev.isHidden}
                />
              </div>

              {rev.comment && (
                <p className="text-sm font-medium text-ink">{rev.comment}</p>
              )}

              {rev.providerReply && (
                <div className="rounded-2xl border border-border bg-surface p-3 text-xs font-semibold text-ink">
                  Provider reply: {rev.providerReply}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AdminReviewsPage({
  searchParams,
}: AdminReviewsPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <Card className="p-8 text-sm font-medium text-muted-foreground">
            Loading reviews...
          </Card>
        </div>
      }
    >
      <AdminReviewsContent searchParams={searchParams} />
    </Suspense>
  );
}
