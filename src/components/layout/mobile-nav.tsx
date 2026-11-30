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
        className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border-2 border-ink bg-white text-ink shadow-[2px_2px_0_0_#1A1A1A] transition-colors hover:bg-taxi focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink cursor-pointer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
      >
        {open ? (
          <X className="h-5 w-5" strokeWidth={2} />
        ) : (
          <Menu className="h-5 w-5" strokeWidth={2} />
        )}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-[70px] z-40 border-b-2 border-ink bg-paper px-4 py-4 shadow-[0_4px_0_0_#1A1A1A]">
          <nav className="flex flex-col gap-1.5">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="rounded-[10px] px-3 py-2.5 text-sm font-semibold text-ink hover:bg-sky"
            >
              Home
            </Link>
            <Link
              href="/providers"
              onClick={() => setOpen(false)}
              className="rounded-[10px] px-3 py-2.5 text-sm font-semibold text-ink hover:bg-sky"
            >
              Find Providers
            </Link>
            <Link
              href="/#services"
              onClick={() => setOpen(false)}
              className="rounded-[10px] px-3 py-2.5 text-sm font-semibold text-ink hover:bg-sky"
            >
              Services
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setOpen(false)}
              className="rounded-[10px] px-3 py-2.5 text-sm font-semibold text-ink hover:bg-sky"
            >
              How it works
            </Link>
            <div className="mt-2 border-t-2 border-ink pt-3">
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
