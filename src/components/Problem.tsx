export default function Problem() {
  const stats = [
    { number: "62%", label: "of heating calls go unanswered during working hours" },
    { number: "85%", label: "of customers who don&rsquo;t get through call the next firm on Google" },
    { number: "78%", label: "of emergency boiler jobs go to the first firm that answers" },
  ];

  return (
    <section id="problem" className="py-20 lg:py-32" aria-labelledby="problem-heading">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-baseline gap-4 lg:gap-8 mb-16">
          <h2
            id="problem-heading"
            className="font-serif font-semibold tracking-tight text-4xl lg:text-5xl leading-tight text-[var(--color-text)]"
          >
            The problem
          </h2>
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--color-text-muted)] opacity-60">
            Section 1 of 5
          </span>
        </div>
        <p className="max-w-prose text-lg leading-relaxed text-[var(--color-text-muted)] mb-16">
          An engineer is under a boiler. The phone rings out. The customer calls
          the next firm on Google. By the time you&rsquo;re back in the office,
          the job&rsquo;s gone &mdash; and so is the revenue. Missed calls and
          slow follow-up quietly cost small heating firms every week.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div
              key={stat.number}
              className="rounded-[20px] border border-black/10 bg-white p-8 shadow-card-contact"
            >
              <div className="font-serif font-bold tracking-tight text-5xl lg:text-6xl text-[var(--color-text)]">
                {stat.number}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 lg:mt-24 rounded-[24px] border border-black/10 bg-white p-8 lg:p-12 shadow-card-ambient">
          <h3 className="font-serif font-semibold tracking-tight text-xl lg:text-2xl leading-tight text-[var(--color-text)] mb-4">
            Mrs Patel&rsquo;s boiler, 7:12pm
          </h3>
          <p className="text-lg leading-relaxed text-[var(--color-text-muted)]">
            Mrs Patel&rsquo;s boiler cuts out at 7:12pm on a Tuesday. She rings
            three local firms. Two go to voicemail. Yours answers &mdash; the AI
            takes her address, the fault, and her preferred slot, and books her
            in for Wednesday morning. The job is yours before she hangs up.
          </p>
        </div>
      </div>
    </section>
  );
}
