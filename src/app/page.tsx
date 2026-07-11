import { Hero } from "@/components/sections/Hero";
import { SignatureGrid } from "@/components/sections/SignatureGrid";
import { AboutSection } from "@/components/sections/AboutSection";
import { TrendingSection } from "@/components/sections/TrendingSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { CTABand } from "@/components/sections/CTABand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SignatureGrid />
      <AboutSection />
      <TrendingSection />
      <ProcessSection />
      <MarqueeSection />
      <CTABand />
    </>
  );
}
