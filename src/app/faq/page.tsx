import { Metadata } from "next";
import FAQ from "@/components/FAQ";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "FAQ | Booked Out",
  description: "Frequently asked questions about Booked Out &mdash; AI answering and booking for UK heating, plumbing, and HVAC firms.",
};

export default function FAQPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
