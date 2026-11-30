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
      ? "tomato"
      : user.role === "HIRER"
      ? "taxi"
      : "tram";

  const roleLabel =
    user.role === "PROVIDER"
      ? "Provider"
      : user.role === "HIRER"
      ? "Hirer"
      : "Admin";

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="border-b-2 border-ink pb-4 pt-1">
          <Logo />
        </div>

        <SidebarNav
          role={user.role}
          pendingBookingsCount={pendingBookingsCount}
        />
      </div>

      <div className="space-y-3 border-t-2 border-ink pt-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-[10px] px-3 py-2 text-xs font-bold text-ink-muted hover:bg-paper hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
          <span>Back to home</span>
        </Link>

        <div className="space-y-3 rounded-[12px] border-2 border-ink bg-paper p-3 shadow-poster-sm">
          <div className="flex items-center gap-2.5">
            <Avatar src={user.image} name={user.name} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-ink">
                {user.name ?? "User"}
              </p>
              <Badge variant={roleVariant} className="mt-1 rotate-0 shadow-none">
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
              <LogOut className="h-3.5 w-3.5" strokeWidth={2} />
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
