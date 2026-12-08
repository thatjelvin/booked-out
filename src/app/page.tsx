import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import DemoTimeline from "@/components/DemoTimeline";
import WhoItsFor from "@/components/WhoItsFor";
import Pricing from "@/components/Pricing";
import ROICalculator from "@/components/ROICalculator";
import Proof from "@/components/Proof";
import FAQ from "@/components/FAQ";
import About from "@/components/About";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <Hero />
        <Problem />
        <Solution />
        <DemoTimeline />
        <WhoItsFor />
        <Pricing />
        <ROICalculator />
        <Proof />
        <FAQ />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
