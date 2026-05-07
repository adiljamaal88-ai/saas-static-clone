import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Logos from "@/components/logos";
import Features from "@/components/features";
import Dashboard from "@/components/dashboard";
import Stats from "@/components/stats";
import Pricing from "@/components/pricing";
import Testimonials from "@/components/testimonials";
import FAQ from "@/components/faq";
import CTA from "@/components/cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="bg-slate-950 text-slate-100 overflow-hidden">
      <Navbar />
      <Hero />
      <Logos />
      <Features />
      <Dashboard />
      <Stats />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}