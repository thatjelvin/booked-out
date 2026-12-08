export default function Proof() {
  return (
    <section id="proof" className="py-20 lg:py-32" aria-labelledby="proof-heading">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-baseline gap-4 lg:gap-8 mb-16">
          <h2
            id="proof-heading"
            className="font-serif font-semibold tracking-tight text-4xl lg:text-5xl leading-tight text-[var(--color-text)]"
          >
            Proof
          </h2>
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--color-text-muted)] opacity-60">
            Section 5 of 5
          </span>
        </div>
        <p className="max-w-prose text-lg leading-relaxed text-[var(--color-text-muted)] mb-16">
          We&rsquo;re working with our first three UK heating firms. Results will
          appear here as they come in &mdash; calls answered, jobs booked,
          revenue recovered.
        </p>

        <div className="rounded-[24px] border border-black/10 bg-white p-8 lg:p-12 shadow-card-ambient max-w-2xl mx-auto">
          <h3 className="font-serif font-semibold text-xl leading-tight text-[var(--color-text)] mb-4">
            Be one of our first three clients
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-text-muted)] mb-6">
            We&rsquo;re taking on three founding clients this quarter. You get
            the pilot rate, direct access to the founder, and a written case
            study once you&rsquo;ve been live for 30 days.
          </p>
          <a
            href="#contact"
            className="flex items-center justify-center rounded-full border border-black/20 bg-white px-8 py-4 text-sm font-medium text-[var(--color-text)] hover:bg-black/5 focus-visible focus-visible-outline"
          >
            Apply for founding client
          </a>
        </div>
      </div>
    </section>
  );
}
