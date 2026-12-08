import Link from "next/link";
import { config } from "@/lib/config";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center" aria-labelledby="hero-heading">
      <div className="mx-auto max-w-7xl px-6 w-full">
        <div className="grid lg:grid-cols-2 lg:gap-12 lg:items-center">
          <div className="lg:pr-8">
            <p className="inline-flex items-center rounded-full border border-black/10 bg-black/5 px-3 py-1 text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wider">
              Live in 7 days
            </p>
            <h1
              id="hero-heading"
              className="font-serif font-semibold tracking-tight text-5xl lg:text-6xl leading-tight mt-3"
            >
              Never miss a boiler job <span className="italic">again</span>
            </h1>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-[var(--color-text-muted)]">
              UK heating firms lose jobs because no one answers the phone while
              they&rsquo;re on a job. Booked Out answers in under 30 seconds,
              qualifies the caller, and books the job straight into your diary
              &mdash; 24/7.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href={config.bookingUrl}
                className="flex items-center justify-center rounded-full bg-[var(--color-text)] px-8 py-4 text-sm font-medium text-[var(--color-bg)] hover:bg-[var(--color-text)]/90 focus-visible focus-visible-outline"
              >
                Book a 20-minute call
              </Link>
              <Link
                href="#how-it-works"
                className="flex items-center justify-center rounded-full border border-black/20 bg-white px-8 py-4 text-sm font-medium text-[var(--color-text)] hover:bg-black/5 focus-visible focus-visible-outline"
              >
                How it works
              </Link>
            </div>
          </div>

          <div className="relative h-[520px] lg:h-[640px] mt-12 lg:mt-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full rounded-[24px] object-cover border border-black/10 shadow-card-stacked"
            >
              <source src="/videos/booked_out_demo_vo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute -inset-1 rounded-[24px] bg-[var(--color-accent)] blur-xl opacity-40 -z-10" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
