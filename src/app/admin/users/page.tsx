import { Suspense } from "react";
import Link from "next/link";
import type { Role } from "@prisma/client";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { getAdminUsers } from "@/lib/admin";
import { PageHeader } from "@/components/layout/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface AdminUsersPageProps {
  searchParams: Promise<{ page?: string; q?: string; role?: string }>;
}

function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(d));
}

function buildUsersHref(page: number, q: string, role: string): string {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (q) params.set("q", q);
  if (role && role !== "ALL") params.set("role", role);
  const qs = params.toString();
  return qs ? `/admin/users?${qs}` : "/admin/users";
}

function getRoleBadgeVariant(role: Role | null): "accepted" | "pending" | "info" | "neutral" {
  switch (role) {
    case "ADMIN":
      return "info";
    case "PROVIDER":
      return "pending";
    case "HIRER":
      return "accepted";
    default:
      return "neutral";
  }
}

async function AdminUsersContent({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string; role?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page ?? "1") || 1;
  const q = params.q?.trim() ?? "";
  const rawRole = params.role?.toUpperCase();
  const roleFilter: Role | "ALL" =
    rawRole === "HIRER" || rawRole === "PROVIDER" || rawRole === "ADMIN"
      ? rawRole
      : "ALL";

  const data = await getAdminUsers(page, q, roleFilter);

  const roleTabs: Array<{ value: Role | "ALL"; label: string }> = [
    { value: "ALL", label: "All roles" },
    { value: "HIRER", label: "Hirers" },
    { value: "PROVIDER", label: "Providers" },
    { value: "ADMIN", label: "Admins" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users directory"
        description={`${data.totalCount} ${data.totalCount === 1 ? "account" : "accounts"} across HireEase.`}
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex flex-wrap gap-2">
          {roleTabs.map((tab) => {
            const active = roleFilter === tab.value;
            return (
              <Link
                key={tab.value}
                href={buildUsersHref(1, q, tab.value)}
                className={cn(
                  "inline-flex min-h-[38px] items-center rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-[var(--dash-ink)] text-white"
                    : "border border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-ink)] hover:border-[var(--dash-border-strong)]"
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>

        <form method="GET" className="flex w-full items-center gap-2 sm:w-auto">
          {roleFilter !== "ALL" && (
            <input type="hidden" name="role" value={roleFilter} />
          )}
          <div className="relative flex-1 sm:flex-initial">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dash-muted)]"
              strokeWidth={1.75}
            />
            <Input
              name="q"
              defaultValue={q}
              placeholder="Search name, email, city..."
              className="w-full rounded-full pl-9 sm:w-60"
            />
          </div>
          <Button type="submit" size="sm" variant="secondary" className="rounded-full">
            Search
          </Button>
        </form>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 border-b border-border bg-inset text-xs font-medium text-text-secondary">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {data.items.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-sm font-medium text-muted-foreground"
                  >
                    No users match your search.
                  </td>
                </tr>
              ) : (
                data.items.map((u) => (
                  <tr
                    key={u.id}
                    className="transition-colors hover:bg-inset/60"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar src={u.image} name={u.name} size="sm" />
                        <span className="font-semibold text-ink">
                          {u.name ?? "Unnamed"}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {u.email}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={getRoleBadgeVariant(u.role)}>
                        {u.role ?? "UNSET"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 font-medium text-muted-foreground">
                      {u.city ?? "—"}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-xs font-medium text-muted-foreground">
                      {formatDate(u.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {data.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-muted-foreground">
            Page {data.page} of {data.totalPages}
          </p>
          <div className="flex items-center gap-2">
            {data.page > 1 ? (
              <Link href={buildUsersHref(data.page - 1, q, roleFilter)}>
                <Button variant="secondary" size="sm">
                  <ChevronLeft className="h-4 w-4" strokeWidth={2} />
                  <span>Previous</span>
                </Button>
              </Link>
            ) : (
              <Button variant="secondary" size="sm" disabled>
                <ChevronLeft className="h-4 w-4" strokeWidth={2} />
                <span>Previous</span>
              </Button>
            )}

            {data.page < data.totalPages ? (
              <Link href={buildUsersHref(data.page + 1, q, roleFilter)}>
                <Button variant="secondary" size="sm">
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={2} />
                </Button>
              </Link>
            ) : (
              <Button variant="secondary" size="sm" disabled>
                <span>Next</span>
                <ChevronRight className="h-4 w-4" strokeWidth={2} />
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminUsersPage({ searchParams }: AdminUsersPageProps) {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="hx-skeleton h-16 w-72 rounded-2xl" />
          <div className="hx-skeleton h-11 w-80 rounded-full" />
          <div className="hx-skeleton h-80 rounded-[20px]" />
        </div>
      }
    >
      <AdminUsersContent searchParams={searchParams} />
    </Suspense>
  );
}
