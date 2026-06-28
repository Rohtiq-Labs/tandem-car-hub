import { AboutSection } from "@/components/sections/AboutSection/AboutSection";
import { CtaSection } from "@/components/sections/CtaSection/CtaSection";
import { CustomCursor } from "@/components/sections/CustomCursor/CustomCursor";
import { FaqSection } from "@/components/sections/FaqSection/FaqSection";
import { FooterSection } from "@/components/sections/FooterSection/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection/HeroSection";
import { LoaderSection } from "@/components/sections/LoaderSection/LoaderSection";
import { Navigation } from "@/components/sections/Navigation/Navigation";
import { ProcessSection } from "@/components/sections/ProcessSection/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection/TestimonialsSection";
import { WhySection } from "@/components/sections/WhySection/WhySection";
import { WorkSection } from "@/components/sections/WorkSection/WorkSection";

export default function Home() {
  return (
    <>
      <LoaderSection />
      <CustomCursor />
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhySection />
        <WorkSection />
        <ProcessSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <FooterSection />
    </>
  );
}
