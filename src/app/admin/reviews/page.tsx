import { Suspense } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { getAdminReviews } from "@/lib/admin";
import { ReviewModerationButton } from "@/components/admin/review-moderation-button";
import { PageHeader } from "@/components/layout/page-header";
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
    <div className="space-y-6">
      <PageHeader
        title="Review moderation"
        description="Inspect hirer reviews and hide or restore entries as needed."
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <Link
              key={tab.key}
              href={`/admin/reviews?visibility=${tab.key}${
                q ? `&q=${encodeURIComponent(q)}` : ""
              }`}
              className={cn(
                "inline-flex min-h-[38px] items-center rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                visibility === tab.key
                  ? "bg-[var(--dash-ink)] text-white"
                  : "border border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-ink)] hover:border-[var(--dash-border-strong)]"
              )}
            >
              {tab.label}
            </Link>
          ))}
        </div>

        <form method="GET" className="flex w-full items-center gap-2 sm:w-auto">
          <input type="hidden" name="visibility" value={visibility} />
          <div className="relative flex-1 sm:flex-initial">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dash-muted)]"
              strokeWidth={1.75}
            />
            <Input
              name="q"
              defaultValue={q}
              placeholder="Search review, hirer, provider..."
              className="w-full rounded-full pl-9 sm:w-60"
            />
          </div>
          <Button type="submit" size="sm" variant="secondary" className="rounded-full">
            Search
          </Button>
        </form>
      </div>

      {reviews.length === 0 ? (
        <Card className="bg-inset p-8 text-center text-sm font-medium text-muted-foreground">
          No reviews match your filter.
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 border-b border-border bg-inset text-xs font-medium text-text-secondary">
                <tr>
                  <th className="px-4 py-3">Rating</th>
                  <th className="px-4 py-3">Review &amp; reply</th>
                  <th className="px-4 py-3">Parties</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {reviews.map((rev) => (
                  <tr
                    key={rev.id}
                    className="align-top transition-colors hover:bg-inset/60"
                  >
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StarRating value={rev.rating} size="sm" />
                    </td>
                    <td className="max-w-md px-4 py-3.5">
                      {rev.comment ? (
                        <p className="line-clamp-3 text-sm text-ink">
                          {rev.comment}
                        </p>
                      ) : (
                        <p className="text-xs italic text-muted-foreground">
                          No written comment
                        </p>
                      )}
                      {rev.providerReply && (
                        <p className="mt-1.5 rounded-xl border border-border bg-inset px-2.5 py-1.5 text-xs text-muted-foreground">
                          <span className="font-semibold text-ink">Reply: </span>
                          {rev.providerReply}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <p className="font-semibold text-ink">
                        {rev.hirer.name ?? rev.hirer.email}
                      </p>
                      <p className="mt-0.5 text-muted-foreground">
                        →{" "}
                        <Link
                          href={`/admin/providers/${rev.providerProfile.id}`}
                          className="font-medium text-ink underline-offset-4 hover:underline"
                        >
                          {rev.providerProfile.user.name ?? "Provider"}
                        </Link>
                      </p>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-xs font-medium text-muted-foreground">
                      {formatDate(rev.createdAt)}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {rev.isHidden ? (
                        <Badge variant="danger">
                          <span className="h-1.5 w-1.5 rounded-full bg-status-danger" />
                          <span>Hidden</span>
                        </Badge>
                      ) : (
                        <Badge variant="accepted">
                          <span className="h-1.5 w-1.5 rounded-full bg-status-accepted" />
                          <span>Visible</span>
                        </Badge>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <ReviewModerationButton
                        reviewId={rev.id}
                        isHidden={rev.isHidden}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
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
        <div className="space-y-6">
          <div className="hx-skeleton h-16 w-72 rounded-2xl" />
          <div className="hx-skeleton h-11 w-64 rounded-full" />
          <div className="hx-skeleton h-80 rounded-[20px]" />
        </div>
      }
    >
      <AdminReviewsContent searchParams={searchParams} />
    </Suspense>
  );
}
