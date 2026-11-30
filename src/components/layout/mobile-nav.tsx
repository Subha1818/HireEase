"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MobileNavProps {
  isLoggedIn: boolean;
}

export function MobileNav({ isLoggedIn }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-ink text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime cursor-pointer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
      >
        {open ? (
          <X className="h-5 w-5" strokeWidth={1.75} />
        ) : (
          <Menu className="h-5 w-5" strokeWidth={1.75} />
        )}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-[var(--nav-height)] z-40 border-b border-white/15 bg-ink px-4 py-4 text-white shadow-lg">
          <nav className="flex flex-col gap-1.5">
            <Link
              href="/providers"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
            >
              Find Providers
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
            >
              How it works
            </Link>
            <Link
              href="/#services"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
            >
              Services
            </Link>
            <div className="mt-2 border-t border-white/15 pt-3">
              <Link
                href={isLoggedIn ? "/dashboard" : "/login"}
                onClick={() => setOpen(false)}
              >
                <Button variant="accent" className="w-full">
                  {isLoggedIn ? "Dashboard" : "Login / Sign up"}
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
