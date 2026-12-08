const faqs = [
  {
    q: "Will customers mind getting a text instead of a call?",
    a:
      "The text is friendly, clearly from your business, and arrives because they called you. Most customers find it helpful &mdash; it means they don&rsquo;t have to keep ringing round.",
  },
  {
    q: "Does it work with my existing phone system?",
    a:
      "Yes. It works alongside your landline or mobile &mdash; we forward missed calls so the text goes out automatically. No new phone system needed.",
  },
  {
    q: "What about gas emergencies?",
    a:
      "Gas leaks and emergencies are flagged immediately and routed to you or your on-call engineer straight away.",
  },
  {
    q: "Does it integrate with my diary?",
    a:
      "Yes &mdash; Jobber, Housecall Pro, ServiceTitan, or a shared Google Calendar. Bookings land straight in your diary.",
  },
  {
    q: "Is there a long contract?",
    a:
      "No. Monthly rolling &mdash; cancel any time. The pilot runs for two weeks and you decide whether to continue.",
  },
  {
    q: "Who owns the customer data?",
    a:
      "You do. Your customer data and message history belong to you, and you can export or delete it at any time. Handled under UK GDPR.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-32" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-7xl px-6">
        <h2
          id="faq-heading"
          className="font-serif font-semibold tracking-tight text-4xl lg:text-5xl leading-tight text-[var(--color-text)] mb-16 text-center"
        >
          Frequently asked questions
        </h2>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group border border-black/10 rounded-[16px] bg-white shadow-card-contact"
            >
              <summary
                className="flex items-center justify-between py-5 px-6 list-none cursor-pointer font-medium text-[var(--color-text)] focus-visible focus-visible-outline"
              >
                {faq.q}
              </summary>
              <div className="px-6 pb-6 text-[var(--color-text-muted)] leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
