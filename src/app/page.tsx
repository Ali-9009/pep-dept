import CardSlider from "@/components/CardSlider";
import CTASection from "@/components/CTASection";
import Faqs from "@/components/Faqs";
import HowItWork from "@/components/HowItWork";
import ProductGrid from "@/components/ProductGrid";
import USShippingCoverage from "@/components/shipping/USShippingCoverage";
import WhyChooseUs from "@/components/WhyChooseUs";
import LaboratoryTransparency from "@/components/LaboratoryTransparency";
import BenefitsMarquee from "@/components/BenefitsMarquee";
import HomeHero from "@/components/HomeHero";
import ProductVerificationNew from "@/components/ProductVerificationNew";
import SameDayDispatch from "@/components/SameDayDispatch";
import VerificationCenter from "@/components/VerificationCenter";

const heroFeatures = [
  {
    title: "≥99% Purity",
    description: "Verified quality",
    icon: "/icons/content.json",
  },
  {
    title: "US Lab Tested",
    description: "Independent COAs",
    icon: "/icons/verified.json",
  },
  {
    title: "Fast Shipping",
    description: "Nationwide delivery",
    icon: "/icons/truck.json",
  },
  {
    title: "24/7 Support",
    description: "Dedicated assistance",
    icon: "/icons/support.json",
  },
];

export default function HomePage() {
  return (
    <main>
      <HomeHero heroFeatures={heroFeatures} />

      <BenefitsMarquee />

      <ProductGrid />

      <WhyChooseUs />

      <VerificationCenter />
      
      <CardSlider />

      <HowItWork />

      <ProductVerificationNew />

      <USShippingCoverage />

      <LaboratoryTransparency />

      <SameDayDispatch />

      <Faqs />

      <CTASection />
    </main>
  );
}
