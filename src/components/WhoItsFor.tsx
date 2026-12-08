const idealCustomers = [
  "5–30 heating engineers",
  "4–20 vans",
  "50+ Google reviews",
  "Uses Jobber, Housecall Pro, ServiceTitan, or a paper diary",
  "London, South East, or North West",
];

export default function WhoItsFor() {
  return (
    <section id="who-its-for" className="bg-[var(--color-bg-elevated)] py-20 lg:py-32 border-y border-black/10" aria-labelledby="who-heading">
      <div className="mx-auto max-w-7xl px-6">
        <h2
          id="who-heading"
          className="font-serif font-semibold tracking-tight text-4xl lg:text-5xl leading-tight text-[var(--color-text)] mb-16 text-center"
        >
          Who it&rsquo;s for
        </h2>

        <div className="max-w-2xl mx-auto space-y-4 mb-20">
          {idealCustomers.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-[16px] border border-black/10 bg-white p-5 shadow-card-contact"
            >
              <span className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-xs font-bold">
                +
              </span>
              <p className="text-sm leading-relaxed text-[var(--color-text)]">{item}</p>
            </div>
          ))}
          <div className="rounded-[16px] border border-black/10 bg-white p-5 shadow-card-contact">
            <p className="text-sm leading-relaxed text-[var(--color-text)]">
              Not sure if you fit? <a href="#contact" className="text-[var(--color-accent)] hover:text-[var(--color-accent)]/90 underline underline-offset-4">Get in touch</a>
              and we&rsquo;ll tell you straight.
            </p>
          </div>
        </div>

        <div className="rounded-[24px] border border-black/10 bg-white p-8 lg:p-12 shadow-card-ambient max-w-xl mx-auto">
          <h3 className="font-serif font-semibold text-lg leading-tight text-[var(--color-text)] mb-3">
            Sole trader?
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
            If you&rsquo;re a one-person firm answering the phone between jobs,
            the pilot is still worth a try &mdash; one recovered job pays for it.
          </p>
        </div>
      </div>
    </section>
  );
}
