import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildFaqJsonLd, buildPageMetadata, safeJsonLd } from "@/lib/seo";
import { HOME_FAQS } from "@/data/home";
import { HeroSection } from "@/components/home/HeroSection";
import { SignatureExperiencesSection } from "@/components/home/SignatureExperiencesSection";
import { PrivateDiningIntroSection } from "@/components/home/PrivateDiningIntroSection";
import { RomanticMomentsSection } from "@/components/home/RomanticMomentsSection";
import { EventsSection } from "@/components/home/EventsSection";
import { DifferenceSection } from "@/components/home/DifferenceSection";
import { GallerySection } from "@/components/home/GallerySection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { AdventuresSection } from "@/components/home/AdventuresSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  title: SITE_CONFIG.defaultTitle,
  description: SITE_CONFIG.defaultDescription,
  image: "/images/opt/hero-private-dinner-1280.webp",
  imageAlt: "Private Desert Dinner styled in the Dubai desert at dusk",
});

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd(HOME_FAQS);

  return (
    <>
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
        />
      )}
      <HeroSection />
      <SignatureExperiencesSection />
      <PrivateDiningIntroSection />
      <RomanticMomentsSection />
      <EventsSection />
      <DifferenceSection />
      <GallerySection />
      <ProcessSection />
      <AdventuresSection />
      <TestimonialsSection surface="sand" />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
