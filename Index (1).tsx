import NavHeader from '@/components/NavHeader';
import HeroSection from '@/components/HeroSection';
import OfferStackSection from '@/components/OfferStackSection';
import TrustedSourcesSection from '@/components/TrustedSourcesSection';

import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import SupportSection from '@/components/SupportSection';
import Footer from '@/components/Footer';
import NeuralBrainBackground from '@/components/NeuralBrainBackground';
import MethodologySection from '@/components/MethodologySection';

const Index = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] relative">
      <NeuralBrainBackground />
      <div className="relative z-10">
        <NavHeader />
        <HeroSection />
        <OfferStackSection />
        <TrustedSourcesSection />
        
        <PricingSection />
        <FAQSection />
        <MethodologySection />
        <SupportSection />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
