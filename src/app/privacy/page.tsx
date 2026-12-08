import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy | Booked Out",
  description: "Booked Out privacy notice &mdash; how we handle your data under UK GDPR and PECR.",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <section className="py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <h1 className="font-serif font-semibold tracking-tight text-5xl lg:text-6xl leading-tight text-[var(--color-text)] mb-8">
              Privacy notice
            </h1>
            <div className="max-w-prose text-[var(--color-text-muted)] leading-relaxed space-y-6">
              <p>
                Booked Out (&ldquo;we&rdquo;, &ldquo;us&rdquo;) provides AI answering
                and booking services for UK heating, plumbing, and HVAC firms. This
                notice explains how we handle your personal data under UK GDPR and
                the Privacy and Electronic Communications Regulations (PECR).
              </p>
              <h2 className="font-serif font-semibold text-xl leading-tight text-[var(--color-text)] mt-8 mb-3">
                What we collect
              </h2>
              <p>
                We collect names, phone numbers, email addresses, addresses, and
                job details provided by customers when they call or text your line.
                This data is used solely to answer calls, qualify enquiries, and
                book jobs on your behalf.
              </p>
              <h2 className="font-serif font-semibold text-xl leading-tight text-[var(--color-text)] mt-8 mb-3">
                How we use it
              </h2>
              <p>
                Data is used to run your booking service, send SMS confirmations,
                and produce weekly reports. We do not sell or share data with third
                parties. Your data belongs to you &mdash; you can export or delete
                it at any time.
              </p>
              <h2 className="font-serif font-semibold text-xl leading-tight text-[var(--color-text)] mt-8 mb-3">
                Contact
              </h2>
              <p>
                Questions about this notice? Email
                <a href="mailto:hello@bookedout.example" className="text-[var(--color-accent)] hover:text-[var(--color-accent)]/90 underline underline-offset-4">
                  hello@bookedout.example
                </a>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
