"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role } from "@prisma/client";
import {
  CalendarCheck,
  LayoutDashboard,
  MessageSquareWarning,
  Search,
  ShieldCheck,
  Star,
  UserCircle,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarNavProps {
  role: Role;
  pendingBookingsCount: number;
  onNavigate?: () => void;
}

interface NavItem {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  badgeCount?: number;
}

export function SidebarNav({
  role,
  pendingBookingsCount,
  onNavigate,
}: SidebarNavProps) {
  const pathname = usePathname();

  const items: NavItem[] =
    role === "PROVIDER"
      ? [
          {
            href: "/dashboard/bookings",
            label: "Bookings",
            icon: CalendarCheck,
            badgeCount: pendingBookingsCount,
          },
          {
            href: "/dashboard/overview",
            label: "Overview",
            icon: LayoutDashboard,
          },
          {
            href: "/dashboard/reviews",
            label: "Reviews",
            icon: Star,
          },
          {
            href: "/dashboard/profile",
            label: "My Profile",
            icon: UserCircle,
          },
        ]
      : role === "HIRER"
      ? [
          {
            href: "/dashboard/overview",
            label: "Overview",
            icon: LayoutDashboard,
          },
          {
            href: "/providers",
            label: "Drivers & Maids",
            icon: Search,
          },
          {
            href: "/dashboard/bookings",
            label: "My Bookings",
            icon: CalendarCheck,
          },
          {
            href: "/dashboard/profile",
            label: "My Profile",
            icon: UserCircle,
          },
        ]
      : [
          {
            href: "/admin/overview",
            label: "Overview",
            icon: LayoutDashboard,
          },
          {
            href: "/admin/providers",
            label: "Providers",
            icon: ShieldCheck,
          },
          {
            href: "/admin/reviews",
            label: "Reviews",
            icon: MessageSquareWarning,
          },
          {
            href: "/admin/users",
            label: "Users",
            icon: Users,
          },
        ];

  return (
    <nav aria-label="Sidebar navigation" className="flex flex-col gap-1.5">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center justify-between rounded-[10px] border-2 px-3.5 py-2.5 text-sm font-bold transition-[transform,box-shadow,background-color] duration-150",
              isActive
                ? "border-ink bg-taxi text-ink shadow-poster-sm"
                : "border-transparent text-ink hover:border-ink hover:bg-paper"
            )}
          >
            <span className="flex items-center gap-2.5">
              <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
              <span>{item.label}</span>
            </span>

            {item.badgeCount !== undefined && item.badgeCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-[6px] border-2 border-ink bg-tomato px-1.5 text-xs font-bold text-white">
                {item.badgeCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
