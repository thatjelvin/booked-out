import { config } from "@/lib/config";

const tiers = [
  {
    name: "Pilot",
    setup: "£495",
    monthly: "—",
    description: "14 days. Missed-call text-back and automated booking on one line. Set up by us.",
    popular: false,
    features: ["One phone line", "Missed-call text-back", "Automated booking by text", "Setup and handover", "Two weeks to prove it"],
    cta: "Start pilot",
  },
  {
    name: "Core",
    setup: "£1,495",
    monthly: "£895–£1,295 /mo",
    description: "Our most popular tier. Unlimited lines, diary integration, after-hours capture, and weekly reports.",
    popular: true,
    features: ["Unlimited phone lines", "Diary integration (Jobber, Housecall Pro, ServiceTitan)", "After-hours capture", "Quote follow-ups", "Review requests", "Weekly revenue report"],
    cta: "Book Core",
  },
  {
    name: "Growth",
    setup: "£2,500",
    monthly: "£1,495–£2,495 /mo",
    description: "For larger firms. Everything in Core, plus priority setup, custom call scripts, and a dedicated onboarding call.",
    popular: false,
    features: ["Everything in Core", "Priority setup", "Custom call scripts", "Dedicated onboarding call", "SLA on response time", "Quarterly review"],
    cta: "Book Growth",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-32" aria-labelledby="pricing-heading">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-baseline gap-4 lg:gap-8 mb-16 text-center">
          <h2
            id="pricing-heading"
            className="font-serif font-semibold tracking-tight text-4xl lg:text-5xl leading-tight text-[var(--color-text)]"
          >
            Simple, honest pricing
          </h2>
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--color-text-muted)] opacity-60">
            Section 3 of 5
          </span>
        </div>
        <p className="max-w-prose mx-auto text-lg leading-relaxed text-[var(--color-text-muted)] mb-16">
          One setup fee, then a monthly fee that scales with your line volume.
          No long lock-in &mdash; monthly rolling, cancel any time.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={`rounded-[24px] border border-black/10 bg-white p-8 lg:p-12 shadow-card-stacked flex flex-col ${
                tier.popular ? "ring-1 ring-black/20" : ""
              }`}
            >
              {tier.popular && (
                <span className="inline-flex items-center rounded-full border border-black/20 bg-black px-2 py-0.5 text-[var(--color-bg)] text-[10px] font-bold uppercase tracking-wider self-start">
                  Currently popular
                </span>
              )}
              <h3 className="font-serif font-semibold tracking-tight text-2xl lg:text-3xl leading-tight text-[var(--color-text)] mt-6 mb-4">
                {tier.name}
              </h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="font-serif font-bold text-4xl lg:text-5xl leading-none text-[var(--color-text)]">{tier.setup}</span>
                <span className="text-sm text-[var(--color-text-muted)] font-medium">setup</span>
              </div>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-8">
                {tier.description}
              </p>
              <ul className="space-y-4 mb-auto">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    <span className="shrink-0 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-[10px] font-bold">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs font-mono uppercase tracking-widest text-[var(--color-text-muted)]">
                {tier.monthly}
              </p>
              <a
                href={tier.popular ? "#contact" : config.bookingUrl}
                className={`mt-8 block text-center rounded-full py-3.5 text-sm font-medium focus-visible focus-visible-outline ${
                  tier.popular
                    ? "bg-[var(--color-text)] text-[var(--color-bg)] hover:bg-[var(--color-text)]/90"
                    : "border border-black/20 bg-white text-[var(--color-text)] hover:bg-black/5"
                }`}
              >
                {tier.cta}
              </a>
            </article>
          ))}
        </div>

        <div className="rounded-[24px] border border-black/10 bg-white p-8 lg:p-12 shadow-card-ambient max-w-2xl mx-auto text-center">
          <h3 className="font-serif font-semibold text-xl lg:text-2xl leading-tight text-[var(--color-text)] mb-4">
            Live in 7 days &mdash; or your pilot is free
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
            We&rsquo;re set up on your line within a week. If we&rsquo;re not live
            in seven days, your pilot extends free until we are.
          </p>
        </div>
      </div>
    </section>
  );
}
