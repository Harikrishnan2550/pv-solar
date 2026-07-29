import HeroSection from '@/components/home/HeroSection';
import ServicesSection from '@/components/home/ServicesSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import PricingSection from '@/components/home/PricingSection';
import BrandPartners from '@/components/ui/BrandPartners';
import HomeGalleryPreview from '@/components/home/HomeGalleryPreview';
import HomeContactPreview from '@/components/home/HomeContactPreview';
import GlobalMasterBackgroundCanvas from '@/components/home/GlobalMasterBackgroundCanvas';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Single Continuous Background Canvas for Whole Home Page */}
      <GlobalMasterBackgroundCanvas />

      {/* Ambient Lighting Orbs */}
      <div className="ambient-orb ambient-orb-blue w-[750px] h-[750px] top-10 left-10 opacity-30 fixed" />
      <div className="ambient-orb ambient-orb-cyan w-[750px] h-[750px] bottom-10 right-10 opacity-25 fixed" />

      {/* Individual Modular Home Sections */}
      <div className="relative z-10 space-y-0">
        <HeroSection />
        <ServicesSection />
        <WhyChooseUs />
        <PricingSection />
        <BrandPartners />
        <HomeGalleryPreview />
        <HomeContactPreview />
      </div>
    </div>
  );
}