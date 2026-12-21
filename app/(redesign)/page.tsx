import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildFaqJsonLd, buildPageMetadata, safeJsonLd } from "@/lib/seo";
import { HOME_FAQS } from "@/data/home";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustStripSection } from "@/components/home/TrustStripSection";
import { CategorySelectorSection } from "@/components/home/CategorySelectorSection";
import { SignatureExperiencesSection } from "@/components/home/SignatureExperiencesSection";
import { DifferenceSection } from "@/components/home/DifferenceSection";
import { GallerySection } from "@/components/home/GallerySection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { AdventuresSection } from "@/components/home/AdventuresSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  title: SITE_CONFIG.defaultTitle,
  description: SITE_CONFIG.defaultDescription,
  image: "/images/opt/hero-private-dinner-1280.webp",
  imageAlt: "Luxury Private Desert Dinner styled in the Dubai desert at dusk",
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
      {/* 2. Cinematic 100svh Hero + Quick-Enquiry Bar */}
      <HeroSection />
      {/* 3. Verifiable Trust Strip */}
      <TrustStripSection />
      {/* 4. Experience Category Selector ("What are you celebrating?") */}
      <CategorySelectorSection />
      {/* 5. Signature Experiences Swipeable Carousel */}
      <SignatureExperiencesSection />
      {/* 6. Why Choose Us ("The Private Desert Difference") */}
      <DifferenceSection />
      {/* 7. Visual Gallery + GSAP Lightbox */}
      <GallerySection />
      {/* 8. How It Works Vertical ScrollTrigger Timeline */}
      <ProcessSection />
      {/* 9. Social Proof (driven by data/trust.ts; hides cleanly when empty) */}
      <TestimonialsSection surface="ivory" />
      {/* 10. Adventures, Cruises & City Tours Carousel */}
      <AdventuresSection />
      {/* 11. FAQ Accordion + FAQPage JSON-LD */}
      <FaqSection />
      {/* 12. Full-Width Image-Backed Final CTA */}
      <FinalCtaSection />
    </>
  );
}
