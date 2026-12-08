import { Metadata } from "next";
import Link from "next/link";
import { config } from "@/lib/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | Booked Out",
  description: "Get in touch with Booked Out &mdash; AI answering and booking for UK heating firms. Book a 20-minute call.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <section className="py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <h1 className="font-serif font-semibold tracking-tight text-5xl lg:text-6xl leading-tight text-[var(--color-text)] mb-6">
              Get in touch
            </h1>
            <p className="max-w-prose text-lg leading-relaxed text-[var(--color-text-muted)] mb-12">
              Book a 20-minute call and we&rsquo;ll show you how Booked Out answers,
              qualifies, and books jobs for your heating firm &mdash; no commitment.
            </p>
            <div className="grid lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="font-serif font-semibold text-xl lg:text-2xl leading-tight text-[var(--color-text)] mb-6">
                  Book a call
                </h2>
                <p className="text-[var(--color-text-muted)] leading-relaxed mb-8">
                  We&rsquo;ll call your line, miss it, and show you the text-back
                  and booking flow in real time.
                </p>
                <Link
                  href={config.bookingUrl}
                  className="flex items-center justify-center rounded-full bg-[var(--color-text)] px-8 py-4 text-sm font-medium text-[var(--color-bg)] hover:bg-[var(--color-text)]/90 focus-visible focus-visible-outline"
                >
                  Book a 20-minute call
                </Link>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="shrink-0 text-[var(--color-accent)]">✉</span>
                  <div>
                    <p className="text-[var(--color-text-muted)] text-xs uppercase tracking-wider font-medium mb-1">Email</p>
                    <a href={`mailto:${config.contactEmail}`} className="text-[var(--color-text)] hover:text-[var(--color-accent)] focus-visible focus-visible-outline">
                      {config.contactEmail}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="shrink-0 text-[var(--color-accent)]">⌁</span>
                  <div>
                    <p className="text-[var(--color-text-muted)] text-xs uppercase tracking-wider font-medium mb-1">LinkedIn</p>
                    <a href={config.linkedinUrl} className="text-[var(--color-text)] hover:text-[var(--color-accent)] focus-visible focus-visible-outline">
                      Jelvin Kiteete
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
