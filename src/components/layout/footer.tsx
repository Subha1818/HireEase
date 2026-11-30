import Link from "next/link";
import { Logo } from "@/components/layout/logo";

export function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <Logo inverted />
          <p className="text-sm text-paper/80">
            Drivers and domestic help across Indian cities.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-sm font-medium text-paper"
        >
          <Link href="/" className="hover:text-taxi transition-colors">
            Home
          </Link>
          <Link href="/#services" className="hover:text-taxi transition-colors">
            Services
          </Link>
          <Link
            href="/#how-it-works"
            className="hover:text-taxi transition-colors"
          >
            How it works
          </Link>
          <Link href="/login" className="hover:text-taxi transition-colors">
            Sign in
          </Link>
        </nav>
      </div>
    </footer>
  );
}
