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
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
      >
        {open ? (
          <X className="h-5 w-5" strokeWidth={1.5} />
        ) : (
          <Menu className="h-5 w-5" strokeWidth={1.5} />
        )}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-16 z-40 border-b border-border bg-surface px-4 py-4 shadow-[0_8px_24px_rgba(31,41,55,0.08)]">
          <nav className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground-secondary hover:bg-surface-muted hover:text-foreground"
            >
              Home
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground-secondary hover:bg-surface-muted hover:text-foreground"
            >
              How it works
            </Link>
            <Link
              href="/#services"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground-secondary hover:bg-surface-muted hover:text-foreground"
            >
              Services
            </Link>
            <div className="mt-2 pt-2 border-t border-border">
              <Link
                href={isLoggedIn ? "/dashboard" : "/login"}
                onClick={() => setOpen(false)}
              >
                <Button className="w-full">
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
