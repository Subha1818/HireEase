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
  MoreHorizontal,
  UserCircle,
  X,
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

const STORAGE_KEY = "hireease-sidebar-collapsed";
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

function getBreadcrumb(pathname: string, role: Role): string {
  const portal =
    role === "ADMIN" ? "Admin" : role === "PROVIDER" ? "Provider" : "Hirer";

  if (pathname.startsWith("/admin/providers/")) return "Admin / Providers / Detail";
  if (pathname.startsWith("/admin/providers")) return "Admin / Providers";
  if (pathname.startsWith("/admin/reviews")) return "Admin / Reviews";
  if (pathname.startsWith("/admin/users")) return "Admin / Users";
  if (pathname.startsWith("/admin/overview")) return "Admin / Overview";
  if (pathname.startsWith("/dashboard/bookings/")) return `${portal} / Bookings / Detail`;
  if (pathname.startsWith("/dashboard/bookings")) return `${portal} / Bookings`;
  if (pathname.startsWith("/dashboard/reviews")) return `${portal} / Reviews`;
  if (pathname.startsWith("/dashboard/profile")) return `${portal} / Profile`;
  if (pathname.startsWith("/providers/")) return `${portal} / Providers / Detail`;
  if (pathname.startsWith("/providers")) return `${portal} / Drivers & Maids`;
  return `${portal} / Overview`;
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
  const [scrolled, setScrolled] = useState(false);
  const collapsed = useSyncExternalStore(
    subscribeCollapsed,
    getCollapsedSnapshot,
    () => false
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarMenuOpen, setSidebarMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const sidebarMenuRef = useRef<HTMLDivElement>(null);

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
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
      if (
        sidebarMenuRef.current &&
        !sidebarMenuRef.current.contains(e.target as Node)
      ) {
        setSidebarMenuOpen(false);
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

  const breadcrumb = getBreadcrumb(pathname, user.role);

  const roleLabel =
    user.role === "PROVIDER"
      ? "Provider"
      : user.role === "ADMIN"
      ? "Admin"
      : "Hirer";

  const renderSidebarBody = (isCollapsed: boolean, closeDrawer?: () => void) => (
    <div className="flex h-full flex-col bg-canvas">
      <div
        className={cn(
          "flex items-center justify-between px-4 py-5",
          isCollapsed && "justify-center px-2"
        )}
      >
        {!isCollapsed ? (
          <Logo />
        ) : (
          <Link
            href="/"
            className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-lime text-sm font-bold text-ink"
            aria-label="HireEase home"
          >
            H
          </Link>
        )}

        {!closeDrawer && (
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={cn(
              "hidden h-7 w-7 items-center justify-center rounded-[10px] border border-border bg-card text-text-secondary transition-colors hover:border-border-strong hover:text-ink lg:inline-flex cursor-pointer",
              isCollapsed && "mt-1"
            )}
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-2">
        <SidebarNav
          role={user.role}
          pendingBookingsCount={pendingCount}
          collapsed={isCollapsed}
          onNavigate={closeDrawer}
        />
      </div>

      <div
        ref={!closeDrawer ? sidebarMenuRef : undefined}
        className="relative border-t border-border p-3"
      >
        {isCollapsed ? (
          <div className="flex flex-col items-center gap-2">
            <Avatar src={user.image} name={user.name} size="sm" />
            <form action={signOutUser}>
              <button
                type="submit"
                title="Sign out"
                aria-label="Sign out"
                className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-border bg-card text-text-secondary transition-colors hover:border-border-strong hover:text-ink cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </form>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-2 rounded-[10px] px-2 py-1.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <Avatar src={user.image} name={user.name} size="sm" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">
                    {user.name ?? "User"}
                  </p>
                  <p className="text-xs text-text-secondary">{roleLabel}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSidebarMenuOpen((p) => !p)}
                aria-label="Account actions"
                aria-expanded={sidebarMenuOpen}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] text-text-secondary transition-colors hover:bg-white/60 hover:text-ink cursor-pointer"
              >
                <MoreHorizontal className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {sidebarMenuOpen && (
              <div className="hx-floating-shadow absolute bottom-16 left-3 right-3 z-40 rounded-[14px] border border-border bg-card p-1.5">
                <Link
                  href="/"
                  onClick={() => {
                    setSidebarMenuOpen(false);
                    closeDrawer?.();
                  }}
                  className="flex items-center gap-2 rounded-[10px] px-3 py-2 text-sm font-medium text-ink hover:bg-canvas"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                  <span>Back to home</span>
                </Link>
                <form action={signOutUser}>
                  <button
                    type="submit"
                    className="flex w-full items-center gap-2 rounded-[10px] px-3 py-2 text-left text-sm font-medium text-status-danger hover:bg-status-danger-bg cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" strokeWidth={1.75} />
                    <span>Sign out</span>
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas">
      {/* Desktop fixed sidebar */}
      <aside
        className={cn(
          "hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:flex-col lg:border-r lg:border-border lg:bg-canvas transition-[width] duration-200 ease-[var(--ease-out)]",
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
            className="fixed inset-0 z-50 flex lg:hidden"
          >
            <div
              className="fixed inset-0 bg-ink/40"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="hx-floating-shadow relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-border bg-canvas"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="absolute right-3 top-4 inline-flex h-8 w-8 items-center justify-center rounded-[10px] border border-border bg-card text-ink cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
              {renderSidebarBody(false, () => setMobileOpen(false))}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content area */}
      <div
        className={cn(
          "flex min-h-screen flex-col transition-[padding-left] duration-200 ease-[var(--ease-out)]",
          collapsed ? "lg:pl-20" : "lg:pl-64"
        )}
      >
        {/* Slim sticky top bar: translucent canvas + blur + scroll hairline; NO page title */}
        <header
          className={cn(
            "sticky top-0 z-20 bg-canvas/85 backdrop-blur-md transition-[border-color] duration-150",
            scrolled ? "border-b border-border" : "border-b border-transparent"
          )}
        >
          <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-card text-ink lg:hidden cursor-pointer"
              >
                <Menu className="h-4 w-4" strokeWidth={1.75} />
              </button>

              <p className="text-[13px] font-medium text-text-secondary">
                {breadcrumb}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                href={notificationHref}
                aria-label={notificationLabel}
                title={notificationLabel}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-card text-ink transition-colors hover:border-border-strong"
              >
                <Bell className="h-4 w-4" strokeWidth={1.75} />
                {pendingCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-lime px-1 text-[10px] font-semibold text-ink tabular-nums">
                    {pendingCount}
                  </span>
                )}
              </Link>

              <div ref={menuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label="Open account menu"
                  aria-expanded={menuOpen}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card p-1 pr-2.5 transition-colors hover:border-border-strong cursor-pointer"
                >
                  <Avatar src={user.image} name={user.name} size="sm" />
                  <span className="hidden max-w-[120px] truncate text-xs font-medium text-ink sm:inline">
                    {user.name ?? "Account"}
                  </span>
                </button>

                {menuOpen && (
                  <div className="hx-floating-shadow absolute right-0 mt-2 w-48 rounded-[14px] border border-border bg-card p-1.5">
                    {user.role !== "ADMIN" && (
                      <Link
                        href="/dashboard/profile"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 rounded-[10px] px-3 py-2 text-sm font-medium text-ink hover:bg-canvas"
                      >
                        <UserCircle className="h-4 w-4" strokeWidth={1.75} />
                        <span>My Profile</span>
                      </Link>
                    )}
                    <Link
                      href="/"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 rounded-[10px] px-3 py-2 text-sm font-medium text-ink hover:bg-canvas"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                      <span>Back to home</span>
                    </Link>
                    <form action={signOutUser}>
                      <button
                        type="submit"
                        className="flex w-full items-center gap-2 rounded-[10px] px-3 py-2 text-left text-sm font-medium text-status-danger hover:bg-status-danger-bg cursor-pointer"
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

        <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
