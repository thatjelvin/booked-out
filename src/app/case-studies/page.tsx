import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Case Studies | Booked Out",
  description: "Case studies from UK heating firms using Booked Out &mdash; AI answering and booking that recovers missed jobs.",
};

export default function CaseStudiesPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <section className="py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <h1 className="font-serif font-semibold tracking-tight text-5xl lg:text-6xl leading-tight text-[var(--color-text)] mb-6">
              Case studies
            </h1>
            <p className="max-w-prose text-lg leading-relaxed text-[var(--color-text-muted)] mb-16">
              We&rsquo;re working with our first three UK heating firms. Results
              &mdash; calls answered, jobs booked, revenue recovered &mdash; will
              appear here as they come in.
            </p>
            <div className="rounded-[24px] border border-black/10 bg-white p-8 lg:p-12 shadow-card-ambient max-w-2xl mx-auto text-center">
              <h2 className="font-serif font-semibold text-xl lg:text-2xl leading-tight text-[var(--color-text)] mb-4">
                Be one of our first three clients
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-muted)] mb-8">
                We&rsquo;re taking on three founding clients this quarter. You get
                the pilot rate, direct access to the founder, and a written case
                study once you&rsquo;ve been live for 30 days.
              </p>
              <a
                href="/contact"
                className="flex items-center justify-center rounded-full border border-black/20 bg-white px-8 py-4 text-sm font-medium text-[var(--color-text)] hover:bg-black/5 focus-visible focus-visible-outline"
              >
                Apply for founding client
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
