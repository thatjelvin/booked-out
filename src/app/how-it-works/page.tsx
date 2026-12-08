import { Metadata } from "next";
import DemoTimeline from "@/components/DemoTimeline";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "How It Works | Booked Out",
  description: "How Booked Out works &mdash; from missed call to booked job in 58 seconds. AI answering and booking for UK heating firms.",
};

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <DemoTimeline />
      </main>
      <Footer />
    </div>
  );
}
