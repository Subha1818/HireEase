"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

function getPageTitle(pathname: string): string {
  if (pathname.startsWith("/admin/overview")) return "Admin Overview";
  if (pathname.startsWith("/admin/providers/")) return "Review Provider";
  if (pathname.startsWith("/admin/providers")) return "Provider Verification";
  if (pathname.startsWith("/admin/reviews")) return "Review Moderation";
  if (pathname.startsWith("/admin/users")) return "Users";
  if (pathname.startsWith("/dashboard/overview")) return "Overview";
  if (pathname.startsWith("/dashboard/bookings/")) return "Booking Details";
  if (pathname.startsWith("/dashboard/bookings")) return "Bookings";
  if (pathname.startsWith("/dashboard/reviews")) return "Reviews";
  if (pathname.startsWith("/dashboard/profile")) return "My Profile";
  if (pathname.endsWith("/request")) return "Request to Hire";
  if (pathname.startsWith("/providers/")) return "Provider Profile";
  if (pathname.startsWith("/providers")) return "Drivers & Maids";
  return "Dashboard";
}

interface DashboardShellClientProps {
  sidebarContent: React.ReactNode;
  children: React.ReactNode;
}

export function DashboardShellClient({
  sidebarContent,
  children,
}: DashboardShellClientProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const title = getPageTitle(pathname);

  return (
    <div className="min-h-screen bg-paper">
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:border-r-2 lg:border-ink lg:bg-white">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-ink/40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="relative flex h-full w-72 max-w-[85vw] flex-col border-r-2 border-ink bg-white shadow-poster-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-[8px] border-2 border-ink bg-paper text-ink cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
            <div
              className="flex h-full flex-col"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) {
                  setMobileOpen(false);
                }
              }}
            >
              {sidebarContent}
            </div>
          </aside>
        </div>
      )}

      {/* Main area */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b-2 border-ink bg-paper px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border-2 border-ink bg-white text-ink shadow-poster-sm hover:bg-taxi lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" strokeWidth={2} />
            </button>
            <h1 className="font-heading text-xl font-extrabold text-ink sm:text-2xl">
              {title}
            </h1>
          </div>
        </header>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
