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
  collapsed?: boolean;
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
  collapsed = false,
  onNavigate,
}: SidebarNavProps) {
  const pathname = usePathname();

  const groups: NavGroup[] =
    role === "PROVIDER"
      ? [
          {
            heading: "Work",
            items: [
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
            ],
          },
          {
            heading: "Account",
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
            heading: "Home",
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
            heading: "Account",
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
            heading: "Moderation",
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
    <nav aria-label="Sidebar navigation" className="flex flex-col gap-5">
      {groups.map((group) => (
        <div key={group.heading} className="space-y-1">
          {!collapsed && (
            <p className="px-3 text-xs font-medium text-text-secondary">
              {group.heading}
            </p>
          )}
          <div className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  onClick={onNavigate}
                  className={cn(
                    "relative flex items-center justify-between rounded-[10px] px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink",
                    collapsed && "justify-center px-0",
                    isActive
                      ? "font-semibold text-ink"
                      : "text-text-secondary hover:bg-white/60 hover:text-ink"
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
                      className="absolute inset-0 rounded-[10px] bg-lime"
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-2.5">
                    <Icon
                      className="h-[18px] w-[18px] shrink-0"
                      strokeWidth={1.75}
                    />
                    {!collapsed && <span>{item.label}</span>}
                  </span>

                  {!collapsed &&
                    item.badgeCount !== undefined &&
                    item.badgeCount > 0 && (
                      <span
                        className={cn(
                          "relative z-10 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold tabular-nums",
                          isActive
                            ? "bg-ink text-white"
                            : "border border-border bg-card text-ink"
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
