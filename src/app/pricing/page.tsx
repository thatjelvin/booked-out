import { Metadata } from "next";
import Pricing from "@/components/Pricing";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Pricing | Booked Out",
  description: "Simple, honest pricing for Booked Out &mdash; AI answering and booking for UK heating firms. Pilot from £495, Core from £895/mo.",
};

export default function PricingPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
