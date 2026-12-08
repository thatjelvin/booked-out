const parts = [
  {
    title: "Answer",
    body:
      "Every inbound call is answered in under 30 seconds, 24/7 &mdash; even at 7:12pm on a Tuesday.",
  },
  {
    title: "Qualify",
    body:
      "The AI asks the right questions: address, fault, urgency, preferred slot. Gas emergencies are flagged immediately.",
  },
  {
    title: "Book",
    body:
      "The job goes straight into your diary &mdash; Jobber, Housecall Pro, ServiceTitan, or a shared Google Calendar.",
  },
  {
    title: "Follow up",
    body:
      "Automatic reminders before the slot, and a review request once the job is done.",
  },
  {
    title: "Report",
    body:
      "Weekly summary of calls answered, jobs booked, and revenue recovered &mdash; no dashboards to learn.",
  },
];

export default function Solution() {
  return (
    <section id="solution" className="bg-[var(--color-bg-elevated)] py-20 lg:py-32 border-y border-black/10" aria-labelledby="solution-heading">
      <div className="mx-auto max-w-7xl px-6">
        <h2
          id="solution-heading"
          className="font-serif font-semibold tracking-tight text-4xl lg:text-5xl leading-tight text-[var(--color-text)] mb-16 text-center"
        >
          How it works
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Hero card: Answer + Book merged vertically */}
          <article
            className="lg:col-span-2 rounded-[24px] border border-black/10 bg-white p-8 lg:p-12 shadow-card-stacked flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-xs font-bold">
                1
              </span>
              <h3 className="font-serif font-semibold text-xl leading-tight text-[var(--color-text)]">
                Answer &amp; book in under 60 seconds
              </h3>
            </div>
            <p className="text-lg leading-relaxed text-[var(--color-text-muted)]">
              While your engineer is under a boiler, the AI answers, qualifies,
              and books the job &mdash; capturing address, fault, and preferred
              slot by text.
            </p>
          </article>

          {parts.slice(1, 4).map((part) => (
            <article
              key={part.title}
              className="rounded-[20px] border border-black/10 bg-white p-8 shadow-card-contact"
            >
              <h3 className="font-serif font-semibold text-lg leading-tight text-[var(--color-text)] mb-3">
                {part.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                {part.body}
              </p>
            </article>
          ))}

          <article className="lg:col-span-3 rounded-[24px] border border-black/10 bg-white p-8 lg:p-12 shadow-card-ambient">
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-xs font-bold">
                5
              </span>
              <h3 className="font-serif font-semibold text-xl leading-tight text-[var(--color-text)]">
                Weekly report, zero dashboards
              </h3>
            </div>
            <p className="text-lg leading-relaxed text-[var(--color-text-muted)]">
              Calls answered, jobs booked, revenue recovered &mdash; delivered to
              your inbox every Monday. Nothing to install, nothing to learn.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
