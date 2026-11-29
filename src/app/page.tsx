import { ApproachSection } from "@/components/sections/ApproachSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IntroSection } from "@/components/sections/IntroSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { TechnologySection } from "@/components/sections/TechnologySection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ProductsSection />
      <ApproachSection />
      <TechnologySection />
      <ContactSection />
    </>
  );
}
