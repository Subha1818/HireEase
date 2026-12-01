"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import type { Role } from "@prisma/client";
import {
  ArrowLeft,
  Bell,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  UserCircle,
  X,
} from "lucide-react";
import { signOutUser } from "@/actions/auth";
import { Logo } from "@/components/layout/logo";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "hireease-sidebar-collapsed";

function getPageMeta(pathname: string): {
  title: string;
  breadcrumb?: string;
} {
  if (pathname.startsWith("/admin/overview"))
    return { title: "Admin Overview", breadcrumb: "Admin" };
  if (pathname.startsWith("/admin/providers/"))
    return { title: "Review Provider", breadcrumb: "Admin / Providers" };
  if (pathname.startsWith("/admin/providers"))
    return { title: "Provider Verification", breadcrumb: "Admin" };
  if (pathname.startsWith("/admin/reviews"))
    return { title: "Review Moderation", breadcrumb: "Admin" };
  if (pathname.startsWith("/admin/users"))
    return { title: "Users", breadcrumb: "Admin" };
  if (pathname.startsWith("/dashboard/overview")) return { title: "Overview" };
  if (pathname.startsWith("/dashboard/bookings/"))
    return { title: "Booking Details", breadcrumb: "Bookings" };
  if (pathname.startsWith("/dashboard/bookings")) return { title: "Bookings" };
  if (pathname.startsWith("/dashboard/reviews")) return { title: "Reviews" };
  if (pathname.startsWith("/dashboard/profile")) return { title: "My Profile" };
  if (pathname.endsWith("/request"))
    return { title: "Request to Hire", breadcrumb: "Drivers & Maids" };
  if (pathname.startsWith("/providers/"))
    return { title: "Provider Profile", breadcrumb: "Drivers & Maids" };
  if (pathname.startsWith("/providers")) return { title: "Drivers & Maids" };
  return { title: "Dashboard" };
}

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

const SIDEBAR_EVENT = "hireease-sidebar-change";

function subscribeCollapsed(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SIDEBAR_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SIDEBAR_EVENT, callback);
  };
}

function getCollapsedSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function DashboardShellClient({
  user,
  pendingCount,
  notificationHref,
  notificationLabel,
  children,
}: DashboardShellClientProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const collapsed = useSyncExternalStore(
    subscribeCollapsed,
    getCollapsedSnapshot,
    () => false
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function toggleCollapsed() {
    try {
      const next = !getCollapsedSnapshot();
      window.localStorage.setItem(STORAGE_KEY, String(next));
      window.dispatchEvent(new Event(SIDEBAR_EVENT));
    } catch {
      // ignore storage errors
    }
  }

  const { title, breadcrumb } = getPageMeta(pathname);

  const roleVariant =
    user.role === "PROVIDER"
      ? "tan"
      : user.role === "HIRER"
      ? "lime"
      : "slate";

  const roleLabel =
    user.role === "PROVIDER"
      ? "Provider"
      : user.role === "HIRER"
      ? "Hirer"
      : "Admin";

  const renderSidebarBody = (isCollapsed: boolean, closeMobile?: () => void) => (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div
          className={cn(
            "flex items-center border-b border-white/10 pb-4 pt-1",
            isCollapsed ? "justify-center" : "justify-between"
          )}
        >
          {isCollapsed ? (
            <Link
              href="/"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime font-display text-base font-extrabold text-ink"
              title="HireEase"
            >
              H
            </Link>
          ) : (
            <Logo inverted />
          )}

          {!closeMobile && (
            <button
              type="button"
              onClick={toggleCollapsed}
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden lg:inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-sidebar-hover text-sidebar-foreground hover:text-white cursor-pointer"
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>
          )}
        </div>

        <SidebarNav
          role={user.role}
          pendingBookingsCount={pendingCount}
          collapsed={isCollapsed}
          onNavigate={closeMobile}
        />
      </div>

      <div className="space-y-3 border-t border-white/10 pt-4">
        <Link
          href="/"
          title={isCollapsed ? "Back to home" : undefined}
          onClick={closeMobile}
          className={cn(
            "flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-sidebar-muted transition-colors hover:bg-sidebar-hover hover:text-white",
            isCollapsed && "justify-center px-0"
          )}
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          {!isCollapsed && <span>Back to home</span>}
        </Link>

        <div
          className={cn(
            "rounded-2xl border border-white/10 bg-sidebar-hover p-3",
            isCollapsed && "flex flex-col items-center p-2"
          )}
        >
          <div
            className={cn(
              "flex items-center gap-2.5",
              isCollapsed && "justify-center"
            )}
          >
            <Avatar src={user.image} name={user.name} size="sm" />
            {!isCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">
                  {user.name ?? "User"}
                </p>
                <Badge variant={roleVariant} className="mt-1">
                  {roleLabel}
                </Badge>
              </div>
            )}
          </div>

          <form action={signOutUser} className={cn("mt-3", isCollapsed && "mt-2")}>
            <button
              type="submit"
              title={isCollapsed ? "Sign out" : undefined}
              className={cn(
                "flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-sidebar px-3 py-2 text-xs font-semibold text-sidebar-foreground transition-colors hover:border-white/30 hover:text-white cursor-pointer",
                isCollapsed && "h-8 w-8 p-0"
              )}
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              {!isCollapsed && <span>Sign out</span>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas">
      {/* Desktop fixed sidebar */}
      <aside
        className={cn(
          "hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:flex-col lg:bg-sidebar transition-[width] duration-200 ease-[var(--ease-out)]",
          collapsed ? "lg:w-20" : "lg:w-64"
        )}
      >
        {renderSidebarBody(collapsed)}
      </aside>

      {/* Mobile slide-over sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex bg-ink/50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full w-72 max-w-[85vw] flex-col bg-sidebar shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="absolute right-3 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-sidebar-hover text-white cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
              {renderSidebarBody(false, () => setMobileOpen(false))}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main area */}
      <div
        className={cn(
          "flex min-h-screen flex-col transition-[padding-left] duration-200 ease-[var(--ease-out)]",
          collapsed ? "lg:pl-20" : "lg:pl-64"
        )}
      >
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-canvas/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-ink lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <div>
              {breadcrumb && (
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {breadcrumb}
                </p>
              )}
              <h1 className="text-lg font-semibold leading-tight text-foreground sm:text-xl">
                {title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href={notificationHref}
              aria-label={notificationLabel}
              title={notificationLabel}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-ink"
            >
              <Bell className="h-4 w-4" strokeWidth={1.75} />
              {pendingCount > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-lime px-1 text-[11px] font-bold text-ink border border-ink">
                  {pendingCount}
                </span>
              )}
            </Link>

            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label="Account menu"
                className="flex items-center gap-2 rounded-full border border-border bg-card p-1 pr-2.5 transition-colors hover:border-ink cursor-pointer"
              >
                <Avatar src={user.image} name={user.name} size="sm" />
                <span className="hidden sm:inline text-xs font-semibold text-foreground">
                  {user.name?.split(" ")[0] ?? "Account"}
                </span>
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-0 mt-2 w-48 rounded-2xl border border-border bg-card p-1.5 shadow-lg"
                  >
                    <Link
                      href={
                        user.role === "ADMIN"
                          ? "/admin/overview"
                          : "/dashboard/profile"
                      }
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-canvas"
                    >
                      <UserCircle className="h-4 w-4" strokeWidth={1.75} />
                      <span>
                        {user.role === "ADMIN" ? "Overview" : "My Profile"}
                      </span>
                    </Link>

                    <form action={signOutUser}>
                      <button
                        type="submit"
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-danger hover:bg-danger-soft cursor-pointer"
                      >
                        <LogOut className="h-4 w-4" strokeWidth={1.75} />
                        <span>Sign out</span>
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
