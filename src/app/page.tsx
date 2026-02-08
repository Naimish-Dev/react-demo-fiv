import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValueProposition from "@/components/ValueProposition";
import Services from "@/components/Services";
import EscrowWorkflow from "@/components/EscrowWorkflow";
import Portfolio from "@/components/Portfolio";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import CTAStrip from "@/components/CTAStrip";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ValueProposition />
        <Services />
        <EscrowWorkflow />
        <Portfolio />
        <WhyChooseUs />
        <Testimonials />
        <CTAStrip />
      </main>
      <Footer />
    </>
  );
}
