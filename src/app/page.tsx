import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileCheck2 } from "lucide-react";

import CardSlider from "@/components/CardSlider";
import CTASection from "@/components/CTASection";
import Faqs from "@/components/Faqs";
import Hero from "@/components/Hero";
import HowItWork from "@/components/HowItWork";
import ProductGrid from "@/components/ProductGrid";
import USShippingCoverage from "@/components/shipping/USShippingCoverage";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProductVerification from "@/components/ProductVerification";
import LaboratoryTransparency from "@/components/LaboratoryTransparency";
import BenefitsMarquee from "@/components/BenefitsMarquee";
import HomeHero from "@/components/HomeHero";
import ProductVerificationNew from "@/components/ProductVerificationNew";
import SameDayDispatch from "@/components/SameDayDispatch";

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

      <CardSlider />

      <HowItWork />

      <ProductVerification />

      <ProductVerificationNew />

      <USShippingCoverage />

      <LaboratoryTransparency />

      <SameDayDispatch />

      <Faqs />

      <CTASection />
    </main>
  );
}
