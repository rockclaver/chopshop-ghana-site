import { Hero } from "@/components/sections/Hero";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { AboutStory } from "@/components/sections/AboutStory";
import { MenuPreview } from "@/components/sections/MenuPreview";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { GalleryStrip } from "@/components/sections/GalleryStrip";
import { OrderCta } from "@/components/sections/OrderCta";

export default function Home() {
  return (
    <>
      <Hero />
      <SignatureDishes />
      <AboutStory />
      <MenuPreview />
      <ProcessSteps />
      <GalleryStrip />
      <OrderCta />
    </>
  );
}
