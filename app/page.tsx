import Hero from "@/components/Hero";
import AIDemo from "@/components/AIDemo";
import PacksShowcase from "@/components/PacksShowcase";
import PainSection from "@/components/PainSection";
import FeaturesSection from "@/components/FeaturesSection";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <AIDemo />
      <PacksShowcase />
      <PainSection />
      <FeaturesSection />
      <Testimonials />
      <Pricing />
      <Footer />
    </main>
  );
}
