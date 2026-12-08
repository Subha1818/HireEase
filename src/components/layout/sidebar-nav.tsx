"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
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

interface NavGroup {
  heading: string;
  items: NavItem[];
}

export function SidebarNav({
  role,
  pendingBookingsCount,
  onNavigate,
}: SidebarNavProps) {
  const pathname = usePathname();

  const groups: NavGroup[] =
    role === "PROVIDER"
      ? [
          {
            heading: "WORK",
            items: [
              {
                href: "/dashboard/overview",
                label: "Overview",
                icon: LayoutDashboard,
              },
              {
                href: "/dashboard/bookings",
                label: "Bookings",
                icon: CalendarCheck,
                badgeCount: pendingBookingsCount,
              },
              {
                href: "/dashboard/reviews",
                label: "Reviews",
                icon: Star,
              },
            ],
          },
          {
            heading: "ACCOUNT",
            items: [
              {
                href: "/dashboard/profile",
                label: "My Profile",
                icon: UserCircle,
              },
            ],
          },
        ]
      : role === "HIRER"
      ? [
          {
            heading: "HOME",
            items: [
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
            ],
          },
          {
            heading: "ACCOUNT",
            items: [
              {
                href: "/dashboard/profile",
                label: "My Profile",
                icon: UserCircle,
              },
            ],
          },
        ]
      : [
          {
            heading: "MODERATION",
            items: [
              {
                href: "/admin/overview",
                label: "Overview",
                icon: LayoutDashboard,
              },
              {
                href: "/admin/providers",
                label: "Providers",
                icon: ShieldCheck,
                badgeCount: pendingBookingsCount,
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
            ],
          },
        ];

  return (
    <nav aria-label="Sidebar navigation" className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.heading} className="space-y-1.5">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--dash-muted)]">
            {group.heading}
          </p>
          <div className="flex flex-col gap-1">
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "relative flex min-h-[40px] items-center justify-between rounded-full px-3.5 py-2 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--dash-lime)]",
                    isActive
                      ? "font-semibold text-[var(--dash-ink)]"
                      : "font-medium text-[var(--dash-muted)] hover:bg-[var(--dash-bg)] hover:text-[var(--dash-ink)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--dash-lime)]"
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-2.5">
                    <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
                    <span>{item.label}</span>
                  </span>

                  {item.badgeCount !== undefined && item.badgeCount > 0 && (
                    <span
                      className={cn(
                        "relative z-10 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold tabular-nums",
                        isActive
                          ? "bg-[var(--dash-ink)] text-white"
                          : "bg-[var(--dash-bg)] text-[var(--dash-ink)]"
                      )}
                    >
                      {item.badgeCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
