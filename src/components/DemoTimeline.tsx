const steps = [
  { label: "Call arrives", detail: "Customer rings while you&rsquo;re on a job." },
  { label: "AI answers", detail: "Picks up in under 30 seconds, any time of day." },
  { label: "Qualifies", detail: "Takes address, fault, urgency, preferred slot." },
  { label: "Books", detail: "Job lands in your diary &mdash; Jobber, Housecall Pro, or Google Calendar." },
  { label: "SMS confirmation", detail: "Customer gets a text confirming the slot." },
  { label: "You do nothing", detail: "Turn up, fix the boiler, get paid." },
];

export default function DemoTimeline() {
  return (
    <section id="how-it-works" className="py-20 lg:py-32" aria-labelledby="demo-heading">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-baseline gap-4 lg:gap-8 mb-16">
          <h2
            id="demo-heading"
            className="font-serif font-semibold tracking-tight text-4xl lg:text-5xl leading-tight text-[var(--color-text)]"
          >
            How it works
          </h2>
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--color-text-muted)] opacity-60">
            Section 2 of 5
          </span>
        </div>
        <p className="max-w-prose text-lg leading-relaxed text-[var(--color-text-muted)] mb-16">
          58 seconds from missed call to booked job. Your firm doesn&rsquo;t lift
          a finger.
        </p>

        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative hidden lg:block" aria-hidden="true">
            <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-[var(--color-text-muted)] text-xs uppercase tracking-widest">
              Before
            </span>
            <span className="absolute bottom-[-4rem] left-1/2 -translate-x-1/2 text-[var(--color-text-muted)] text-xs uppercase tracking-widest">
              After
            </span>
          </div>

          <div className="space-y-8">
            {steps.map((step, i) => (
              <div
                key={step.label}
                className="flex items-end gap-4 group"
              >
                <div className="flex h-10 items-center gap-3 shrink-0">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/20 bg-white text-[var(--color-text)] text-xs font-bold shadow-sm">
                    {i + 1}
                  </span>
                  <span className="text-[var(--color-text-muted)] text-xs uppercase tracking-widest font-medium">
                    {step.label}
                  </span>
                </div>
                <div className="w-0 flex-1 border-t border-black/10" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[var(--color-text-muted)] min-w-0">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="col-span-1 lg:col-span-1 rounded-[24px] border border-black/10 bg-white p-8 lg:p-12 shadow-card-stacked">
            <h3 className="font-serif font-semibold text-xl lg:text-2xl leading-tight text-[var(--color-text)] mb-6">
              Want a demo with your firm&rsquo;s name?
            </h3>
            <p className="text-sm leading-relaxed text-[var(--color-text-muted)] mb-8">
              We&rsquo;ll call your line, miss it, and show you the text-back and
              booking flow in real time &mdash; no commitment.
            </p>
            <a
              href="#contact"
              className="flex items-center justify-center rounded-full border border-black/20 bg-white px-6 py-3.5 text-sm font-medium text-[var(--color-text)] hover:bg-black/5 focus-visible focus-visible-outline"
            >
              Request a live demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
