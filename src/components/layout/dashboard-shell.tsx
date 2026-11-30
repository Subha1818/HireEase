import Link from "next/link";
import type { Role } from "@prisma/client";
import { ArrowLeft, LogOut } from "lucide-react";
import { signOutUser } from "@/actions/auth";
import { getPendingBookingsCountForProvider } from "@/lib/bookings";
import { DashboardShellClient } from "@/components/layout/dashboard-shell-client";
import { Logo } from "@/components/layout/logo";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface DashboardShellProps {
  user: {
    id: string;
    name: string | null;
    image: string | null;
    role: Role;
  };
  children: React.ReactNode;
}

export async function DashboardShell({ user, children }: DashboardShellProps) {
  const pendingBookingsCount =
    user.role === "PROVIDER"
      ? await getPendingBookingsCountForProvider(user.id)
      : 0;

  const roleVariant =
    user.role === "PROVIDER"
      ? "ink"
      : user.role === "HIRER"
      ? "lime"
      : "neutral";

  const roleLabel =
    user.role === "PROVIDER"
      ? "Provider"
      : user.role === "HIRER"
      ? "Hirer"
      : "Admin";

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="border-b border-border pb-4 pt-1">
          <Logo />
        </div>

        <SidebarNav
          role={user.role}
          pendingBookingsCount={pendingBookingsCount}
        />
      </div>

      <div className="space-y-3 border-t border-border pt-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-muted-foreground hover:bg-background hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Back to home</span>
        </Link>

        <div className="space-y-3 rounded-2xl border border-border bg-background p-3">
          <div className="flex items-center gap-2.5">
            <Avatar src={user.image} name={user.name} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">
                {user.name ?? "User"}
              </p>
              <Badge variant={roleVariant} className="mt-1">
                {roleLabel}
              </Badge>
            </div>
          </div>

          <form action={signOutUser}>
            <Button
              type="submit"
              variant="secondary"
              size="sm"
              className="w-full"
            >
              <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Sign out</span>
            </Button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <DashboardShellClient sidebarContent={sidebarContent}>
      {children}
    </DashboardShellClient>
  );
}
