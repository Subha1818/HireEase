"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role } from "@prisma/client";
import {
  ArrowLeft,
  Bell,
  CalendarCheck,
  LayoutDashboard,
  LogOut,
  MessageSquareWarning,
  MoreHorizontal,
  Search,
  ShieldCheck,
  Star,
  UserCircle,
  Users,
} from "lucide-react";
import { signOutUser } from "@/actions/auth";
import { Logo } from "@/components/layout/logo";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface DashboardShellClientProps {
  user: {
    name: string | null;
    image: string | null;
    role: Role;
  };
  pendingCount: number;
  notificationHref: string;
  notificationLabel: string;
  children: React.ReactNode;
}

export function DashboardShellClient({
  user,
  pendingCount,
  notificationHref,
  notificationLabel,
  children,
}: DashboardShellClientProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [sidebarMenuOpen, setSidebarMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const sidebarMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 4;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        sidebarMenuRef.current &&
        !sidebarMenuRef.current.contains(e.target as Node)
      ) {
        setSidebarMenuOpen(false);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const roleLabel =
    user.role === "PROVIDER"
      ? "Provider"
      : user.role === "ADMIN"
      ? "Admin"
      : "Hirer";

  const mobileTabs =
    user.role === "PROVIDER"
      ? [
          { href: "/dashboard/overview", label: "Overview", icon: LayoutDashboard },
          { href: "/dashboard/bookings", label: "Bookings", icon: CalendarCheck },
          { href: "/dashboard/reviews", label: "Reviews", icon: Star },
          { href: "/dashboard/profile", label: "Profile", icon: UserCircle },
        ]
      : user.role === "HIRER"
      ? [
          { href: "/dashboard/overview", label: "Home", icon: LayoutDashboard },
          { href: "/providers", label: "Search", icon: Search },
          { href: "/dashboard/bookings", label: "Bookings", icon: CalendarCheck },
          { href: "/dashboard/profile", label: "Profile", icon: UserCircle },
        ]
      : [
          { href: "/admin/overview", label: "Overview", icon: LayoutDashboard },
          { href: "/admin/providers", label: "Providers", icon: ShieldCheck },
          { href: "/admin/reviews", label: "Reviews", icon: MessageSquareWarning },
          { href: "/admin/users", label: "Users", icon: Users },
        ];

  return (
    <div className="hx-dashboard min-h-screen bg-[var(--dash-bg)] text-[var(--dash-ink)]">
      {/* Desktop & tablet fixed white sidebar (232px) */}
      <aside className="hidden md:fixed md:inset-y-0 md:left-0 md:z-30 md:flex md:w-[232px] md:flex-col md:border-r md:border-[var(--dash-border)] md:bg-[var(--dash-surface)]">
        <div className="flex h-full flex-col">
          <div className="space-y-3 px-5 pb-4 pt-6">
            <Logo />
            <Link
              href="/"
              className="inline-flex min-h-[36px] w-full items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--dash-muted)] transition-colors duration-150 hover:bg-[var(--dash-bg)] hover:text-[var(--dash-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink)]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>Back to home</span>
            </Link>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-1">
            <SidebarNav role={user.role} pendingBookingsCount={pendingCount} />
          </div>

          <div ref={sidebarMenuRef} className="relative p-3">
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-[var(--dash-bg)] p-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <Avatar src={user.image} name={user.name} size="md" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--dash-ink)]">
                    {user.name ?? "User"}
                  </p>
                  <p className="text-xs text-[var(--dash-muted)]">
                    {roleLabel}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSidebarMenuOpen((p) => !p)}
                aria-label="Account actions"
                aria-expanded={sidebarMenuOpen}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--dash-muted)] transition-colors hover:bg-[var(--dash-surface)] hover:text-[var(--dash-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink)] cursor-pointer"
              >
                <MoreHorizontal className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            {sidebarMenuOpen && (
              <div className="hx-floating-shadow absolute bottom-20 left-3 right-3 z-40 rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-1.5">
                <form action={signOutUser}>
                  <button
                    type="submit"
                    className="flex min-h-[40px] w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-status-danger hover:bg-status-danger-bg cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" strokeWidth={1.75} />
                    <span>Sign out</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex min-h-screen flex-col md:pl-[232px]">
        {/* Header: ONLY notification bell right-aligned (no duplicate user chip, no breadcrumb) */}
        <header
          className={cn(
            "sticky top-0 z-20 bg-[var(--dash-bg)]/90 backdrop-blur-md transition-[border-color] duration-150",
            scrolled
              ? "border-b border-[var(--dash-border)]"
              : "border-b border-transparent"
          )}
        >
          <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between px-5 md:justify-end md:px-10">
            <div className="flex items-center gap-2 md:hidden">
              <Link
                href="/"
                aria-label="Back to home"
                title="Back to home"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--dash-muted)] transition-colors hover:bg-[var(--dash-surface)] hover:text-[var(--dash-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink)]"
              >
                <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
              </Link>
              <Logo />
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={notificationHref}
                aria-label={notificationLabel}
                title={notificationLabel}
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-ink)] transition-colors hover:border-[var(--dash-border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink)] md:h-10 md:w-10"
              >
                <Bell className="h-5 w-5" strokeWidth={1.75} />
                {pendingCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--dash-lime)] px-1 text-[11px] font-bold text-[var(--dash-ink)] tabular-nums">
                    {pendingCount}
                  </span>
                )}
              </Link>

              {/* Mobile-only account menu with Sign out */}
              <div ref={mobileMenuRef} className="relative md:hidden">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((p) => !p)}
                  aria-label="Account menu"
                  aria-expanded={mobileMenuOpen}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--dash-border)] bg-[var(--dash-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink)] cursor-pointer"
                >
                  <Avatar src={user.image} name={user.name} size="sm" />
                </button>

                {mobileMenuOpen && (
                  <div className="hx-floating-shadow absolute right-0 mt-2 w-48 rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-1.5">
                    <div className="border-b border-[var(--dash-border)] px-3 py-2">
                      <p className="truncate text-sm font-semibold text-[var(--dash-ink)]">
                        {user.name ?? "User"}
                      </p>
                      <p className="text-xs text-[var(--dash-muted)]">
                        {roleLabel}
                      </p>
                    </div>
                    {user.role !== "ADMIN" && (
                      <Link
                        href="/dashboard/profile"
                        onClick={() => setMobileMenuOpen(false)}
                        className="mt-1 flex min-h-[40px] items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[var(--dash-ink)] hover:bg-[var(--dash-bg)]"
                      >
                        <UserCircle className="h-4 w-4" strokeWidth={1.75} />
                        <span>My Profile</span>
                      </Link>
                    )}
                    <form action={signOutUser}>
                      <button
                        type="submit"
                        className="mt-0.5 flex min-h-[40px] w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-status-danger hover:bg-status-danger-bg cursor-pointer"
                      >
                        <LogOut className="h-4 w-4" strokeWidth={1.75} />
                        <span>Sign out</span>
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1200px] flex-1 scroll-mt-14 px-5 pb-24 pt-4 md:px-10 md:py-8">
          {children}
        </main>
      </div>

      {/* Mobile bottom tab bar (< 768px) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-[var(--dash-border)] bg-[var(--dash-surface)] px-2 py-1.5 md:hidden"
      >
        {mobileTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            pathname === tab.href || pathname.startsWith(`${tab.href}/`);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-medium transition-colors",
                isActive
                  ? "bg-[var(--dash-lime)] font-semibold text-[var(--dash-ink)]"
                  : "text-[var(--dash-muted)] hover:text-[var(--dash-ink)]"
              )}
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} />
              <span className="truncate">{tab.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
