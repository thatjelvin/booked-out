import Link from "next/link";
import { config } from "@/lib/config";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32" aria-labelledby="about-heading">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div className="relative hidden lg:block" aria-hidden="true">
            <div className="absolute -inset-1 rounded-[24px] bg-[var(--color-accent)] blur-xl opacity-30 -z-10" />
            <div className="relative rounded-[24px] border border-black/10 bg-white p-4 shadow-card-stacked">
              <div className="aspect-[4/5] rounded-[20px] overflow-hidden bg-black/5 flex items-center justify-center">
                <span className="text-[var(--color-text-muted)] font-serif text-lg italic">
                  Founder portrait
                </span>
              </div>
            </div>
          </div>

          <div>
            <h2
              id="about-heading"
              className="font-serif font-semibold tracking-tight text-4xl lg:text-5xl leading-tight text-[var(--color-text)] mb-6"
            >
              About Jelvin
            </h2>
            <p className="text-lg leading-relaxed text-[var(--color-text-muted)] mb-8">
              I&rsquo;m Jelvin Kiteete, an AI/ML engineer building Booked Out
              solo. I build the automations myself &mdash; no agency middleman,
              no offshore support team. I&rsquo;m based in India and serve UK
              heating firms on UK hours, in UK English.
            </p>
            <p className="text-lg leading-relaxed text-[var(--color-text-muted)] mb-10">
              Everything on this site is real. The results will be real too &mdash;
              starting with our first three clients.
            </p>
            <div className="flex gap-4">
              <a
                href={`mailto:${config.contactEmail}`}
                className="flex items-center justify-center rounded-full border border-black/20 bg-white px-6 py-3.5 text-sm font-medium text-[var(--color-text)] hover:bg-black/5 focus-visible focus-visible-outline"
              >
                Get in touch
              </a>
              <Link
                href={config.linkedinUrl}
                className="flex items-center justify-center rounded-full border border-black/20 bg-white px-6 py-3.5 text-sm font-medium text-[var(--color-text)] hover:bg-black/5 focus-visible focus-visible-outline"
              >
                LinkedIn
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
