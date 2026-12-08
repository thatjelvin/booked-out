import Link from "next/link";
import { config } from "@/lib/config";

export default function FinalCTA() {
  return (
    <section id="contact" className="bg-[var(--color-text)] py-20 lg:py-32" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-[24px] border border-black/20 bg-white/5 p-8 lg:p-16 shadow-card-stacked">
          <div className="grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div>
              <h2
                id="cta-heading"
                className="font-serif font-semibold tracking-tight text-3xl lg:text-4xl leading-tight text-white mb-6"
              >
                Ready to stop losing jobs?
              </h2>
              <p className="text-white/70 leading-relaxed mb-8 max-w-lg">
                Book a 20-minute call. We&rsquo;ll show you how the AI answers,
                qualifies, and books &mdash; and whether it fits your firm.
              </p>
              <Link
                href={config.bookingUrl}
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-8 py-4 text-sm font-medium text-[var(--color-accent-fg)] hover:bg-[var(--color-accent)]/90 focus-visible focus-visible-outline"
              >
                Book a 20-minute call
              </Link>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="shrink-0 text-[var(--color-accent)]">✉</span>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wider font-medium mb-1">Email</p>
                  <a href={`mailto:${config.contactEmail}`} className="text-white hover:text-[var(--color-accent)] focus-visible focus-visible-outline">
                    {config.contactEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="shrink-0 text-[var(--color-accent)]">⌁</span>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wider font-medium mb-1">LinkedIn</p>
                  <a href={config.linkedinUrl} className="text-white hover:text-[var(--color-accent)] focus-visible focus-visible-outline">
                    Jelvin Kiteete
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
