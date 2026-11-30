import { Suspense } from "react";
import Link from "next/link";
import type { Role } from "@prisma/client";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { getAdminUsers } from "@/lib/admin";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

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

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-bold text-ink">
          {data.totalCount} {data.totalCount === 1 ? "user" : "users"} found
        </p>

        <form method="GET" className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink"
              strokeWidth={2}
            />
            <Input
              name="q"
              defaultValue={q}
              placeholder="Search name, email, city..."
              className="w-56 pl-9"
            />
          </div>

          <Select
            name="role"
            defaultValue={roleFilter}
            className="w-36"
            aria-label="Filter by role"
          >
            <option value="ALL">All roles</option>
            <option value="HIRER">Hirer</option>
            <option value="PROVIDER">Provider</option>
            <option value="ADMIN">Admin</option>
          </Select>

          <Button type="submit" size="sm" variant="secondary">
            Apply
          </Button>
        </form>
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b-2 border-ink bg-sky text-xs font-bold uppercase text-ink">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-ink/15">
            {data.items.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center font-medium text-ink-muted"
                >
                  No users match your filter.
                </td>
              </tr>
            ) : (
              data.items.map((u) => (
                <tr key={u.id} className="bg-white">
                  <td className="px-4 py-3 font-bold text-ink">
                    {u.name ?? "Unnamed"}
                  </td>
                  <td className="px-4 py-3 font-medium text-ink-muted">
                    {u.email}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={
                        u.role === "ADMIN"
                          ? "tram"
                          : u.role === "PROVIDER"
                          ? "tomato"
                          : "taxi"
                      }
                      className="rotate-0 shadow-none"
                    >
                      {u.role ?? "Unassigned"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 font-medium text-ink">
                    {u.city ?? "N/A"}
                  </td>
                  <td className="px-4 py-3 font-medium text-ink-muted">
                    {formatDate(u.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Card>

      {data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          {data.page > 1 && (
            <Link
              href={buildUsersHref(data.page - 1, q, roleFilter)}
              className="inline-flex h-9 items-center gap-1 rounded-[10px] border-2 border-ink bg-white px-3 text-xs font-bold text-ink shadow-poster-sm hover:bg-taxi"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
              <span>Prev</span>
            </Link>
          )}
          <span className="text-xs font-bold text-ink-muted">
            Page {data.page} of {data.totalPages}
          </span>
          {data.page < data.totalPages && (
            <Link
              href={buildUsersHref(data.page + 1, q, roleFilter)}
              className="inline-flex h-9 items-center gap-1 rounded-[10px] border-2 border-ink bg-white px-3 text-xs font-bold text-ink shadow-poster-sm hover:bg-taxi"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default function AdminUsersPage({ searchParams }: AdminUsersPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <Card className="p-8 text-sm font-medium text-ink-muted">
            Loading users...
          </Card>
        </div>
      }
    >
      <AdminUsersContent searchParams={searchParams} />
    </Suspense>
  );
}
