import Link from "next/link";
import { config } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white py-12 lg:py-20" aria-label="Footer">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <div className="font-serif font-semibold tracking-tight text-2xl text-[var(--color-text)] mb-4">
              Booked <span className="text-[var(--color-accent)]">Out</span>
            </div>
            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
              AI answering + booking for UK heating, plumbing, and HVAC firms.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-4">Product</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#how-it-works" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible focus-visible-outline">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible focus-visible-outline">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#faq" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible focus-visible-outline">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible focus-visible-outline">
                  About
                </Link>
              </li>
              <li>
                <a href={config.linkedinUrl} className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible focus-visible-outline">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible focus-visible-outline">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible focus-visible-outline">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-black/10 pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <p className="text-xs text-[var(--color-text-muted)]">
            Booked Out. UK GDPR and PECR compliant. Not a Gas Safe register &mdash;
            always use a registered heating engineer for gas work.
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">
            &copy; 2026 Booked Out
          </p>
        </div>
      </div>
    </footer>
  );
}
