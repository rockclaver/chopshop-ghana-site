import type { Metadata } from "next";

import { Hero } from "@/components/hero";
import { Section } from "@/components/section";
import { SignatureGrid } from "@/components/signature-grid";
import { About } from "@/components/about";
import { TrendingTabs } from "@/components/trending-tabs";
import { ProcessSteps } from "@/components/process-steps";
import { Marquee } from "@/components/marquee";
import { OrderCTA } from "@/components/order-cta";
import { CTAButton } from "@/components/cta-button";

export const metadata: Metadata = {
  title: "ChopShop Ghana | Ghanaian Flavor, Elevated",
  description:
    "Fresh, bold, and made to satisfy — every single plate. Signature Ghanaian dishes from ChopShop, Accra.",
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section
        tone="espresso"
        kicker="Today's Signature"
        title="Plates worth crossing town for"
        subtitle="The dishes that built our name — cooked fresh, plated with care, and ready whenever you are."
      >
        <SignatureGrid />
        <div className="mt-14 flex justify-center">
          <CTAButton href="/menu" variant="outline">
            View Full Menu
          </CTAButton>
        </div>
      </Section>

      <About />

      <Section
        tone="espresso-2"
        kicker="Trending Now"
        title="What Accra's ordering this week"
        subtitle="Our most-requested plates, filtered by what you're craving."
      >
        <TrendingTabs />
      </Section>

      <Section
        tone="cream"
        kicker="How We Serve You"
        title="From our kitchen to your table"
        subtitle="Three simple steps stand between you and your next favorite meal."
      >
        <ProcessSteps tone="cream" />
      </Section>

      <Marquee />

      <OrderCTA />
    </>
  );
}
