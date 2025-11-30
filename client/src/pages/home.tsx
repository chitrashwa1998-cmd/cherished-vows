import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import ProductIntroSection from "@/components/ProductIntroSection";
import FeaturesSection from "@/components/FeaturesSection";
import DemoPreviewSection from "@/components/DemoPreviewSection";
import EmotionalStorySection from "@/components/EmotionalStorySection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" data-testid="page-home">
      <Header />
      <HeroSection />
      <ProblemSection />
      <ProductIntroSection />
      <FeaturesSection />
      <DemoPreviewSection />
      <EmotionalStorySection />
      <HowItWorksSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
