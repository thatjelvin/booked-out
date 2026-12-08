import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms | Booked Out",
  description: "Booked Out terms of service &mdash; AI answering and booking for UK heating firms.",
};

export default function TermsPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <section className="py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <h1 className="font-serif font-semibold tracking-tight text-5xl lg:text-6xl leading-tight text-[var(--color-text)] mb-8">
              Terms of service
            </h1>
            <div className="max-w-prose text-[var(--color-text-muted)] leading-relaxed space-y-6">
              <p>
                These terms govern your use of Booked Out&rsquo;s AI answering and
                booking service. By signing up for the pilot or a paid plan, you
                agree to these terms.
              </p>
              <h2 className="font-serif font-semibold text-xl leading-tight text-[var(--color-text)] mt-8 mb-3">
                The pilot
              </h2>
              <p>
                The pilot runs for 14 days on one phone line. It&rsquo;s free to
                try, and you&rsquo;re under no obligation to continue afterwards.
              </p>
              <h2 className="font-serif font-semibold text-xl leading-tight text-[var(--color-text)] mt-8 mb-3">
                Pricing and cancellation
              </h2>
              <p>
                Paid plans are monthly rolling. You can cancel at any time.
                Cancellation takes effect at the end of your current billing
                period.
              </p>
              <h2 className="font-serif font-semibold text-xl leading-tight text-[var(--color-text)] mt-8 mb-3">
                Your responsibility
              </h2>
              <p>
                Booked Out is not a Gas Safe register. Gas emergencies are flagged
                and routed to you, but you remain responsible for using a registered
                heating engineer for all gas work.
              </p>
              <h2 className="font-serif font-semibold text-xl leading-tight text-[var(--color-text)] mt-8 mb-3">
                Contact
              </h2>
              <p>
                Questions? Email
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
