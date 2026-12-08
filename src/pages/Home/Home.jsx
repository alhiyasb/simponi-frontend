
import VisionSection from "../../components/landing/VisionSection";
import MarqueeSection from "../../components/landing/MarqueeSection";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import FAQButton from "../../components/layout/FAQButton";

import HeroSection from "../../components/landing/HeroSection";
import ServiceSection from "../../components/landing/ServiceSection";
import FeatureSection from "../../components/landing/FeatureSection";
import StatisticSection from "../../components/landing/StatisticSection";

export default function Home() {
  return (
    <div>
      <Navbar />

      <main>
        <HeroSection />
        <MarqueeSection />
        <ServiceSection />
        <FeatureSection />
        <VisionSection />
        <StatisticSection />
      </main>

      <Footer />
      <FAQButton />
    </div>
  );
}
