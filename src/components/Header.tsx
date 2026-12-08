import Link from "next/link";
import { config } from "@/lib/config";
import { Menu, X } from "lucide-react";

export default function Header() {
  return (
    <header className="relative z-50">
      <div className="border-b border-black/6 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex h-16 items-center justify-between lg:h-20">
            <Link
              href="/"
              className="font-serif font-semibold text-[var(--color-text)] tracking-tight text-2xl lg:text-3xl"
              aria-label="Booked Out home"
            >
              Booked <span className="text-[var(--color-accent)]">Out</span>
            </Link>

            <nav
              className="hidden lg:flex items-center gap-8 text-sm font-medium"
              aria-label="Main navigation"
            >
              <Link
                href="#how-it-works"
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible focus-visible-outline px-2 py-1"
              >
                How it works
              </Link>
              <Link
                href="#who-its-for"
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible focus-visible-outline px-2 py-1"
              >
                Who it&rsquo;s for
              </Link>
              <Link
                href="#pricing"
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible focus-visible-outline px-2 py-1"
              >
                Pricing
              </Link>
              <Link
                href="#faq"
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible focus-visible-outline px-2 py-1"
              >
                FAQ
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href={config.bookingUrl}
                className="hidden sm:inline-flex items-center justify-center rounded-full bg-[var(--color-text)] px-6 py-3 text-sm font-medium text-[var(--color-bg)] hover:bg-[var(--color-text)]/90 focus-visible focus-visible-outline"
              >
                Book a 20-minute call
              </Link>
              <button
                className="lg:hidden inline-flex items-center justify-center rounded-full border border-black/10 px-3 py-2 text-[var(--color-text)] hover:bg-neutral-50 focus-visible focus-visible-outline"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu (simple, accessible) */}
        <div className="lg:hidden border-t border-black/6">
          <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
            <div className="text-sm font-medium text-[var(--color-text)]">Menu</div>
            <button className="inline-flex items-center justify-center rounded-full border border-black/10 px-3 py-2 text-[var(--color-text)] hover:bg-neutral-50 focus-visible focus-visible-outline" aria-label="Close menu">
              <X className="size-5" />
            </button>
          </div>
          <nav className="mx-auto max-w-7xl px-6 pb-4 space-y-3">
            <Link
              href="#how-it-works"
              className="block rounded-full px-4 py-2.5 text-sm font-medium text-[var(--color-text-muted)] hover:bg-black/5 hover:text-[var(--color-text)] focus-visible focus-visible-outline"
            >
              How it works
            </Link>
            <Link
              href="#who-its-for"
              className="block rounded-full px-4 py-2.5 text-sm font-medium text-[var(--color-text-muted)] hover:bg-black/5 hover:text-[var(--color-text)] focus-visible focus-visible-outline"
            >
              Who it&rsquo;s for
            </Link>
            <Link
              href="#pricing"
              className="block rounded-full px-4 py-2.5 text-sm font-medium text-[var(--color-text-muted)] hover:bg-black/5 hover:text-[var(--color-text)] focus-visible focus-visible-outline"
            >
              Pricing
            </Link>
            <Link
              href="#faq"
              className="block rounded-full px-4 py-2.5 text-sm font-medium text-[var(--color-text-muted)] hover:bg-black/5 hover:text-[var(--color-text)] focus-visible focus-visible-outline"
            >
              FAQ
            </Link>
            <Link
              href={config.bookingUrl}
              className="block rounded-full px-4 py-2.5 text-sm font-medium text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent)]/90 focus-visible focus-visible-outline"
            >
              Book a 20-minute call
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
