import type { FaqItem } from "@/components/ui/Accordion";

export type ExperienceCategory =
  | "dining"
  | "events"
  | "adventures"
  | "tours"
  | "cruises";

export interface ExperiencePackage {
  id: string;
  name: string;
  priceAED: number;
  priceBasis: string;
  summary: string;
  highlights: string[];
  badge?: string;
  image?: string;
  imageAlt?: string;
}

export interface ExperienceData {
  slug: string;
  category: ExperienceCategory;
  categoryLabel: string;
  categoryHref: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  whatsappMessage: string;
  hero: {
    src: string;
    alt: string;
  };
  facts: {
    duration: string;
    pickup: string;
    groupSize: string;
    priceDisplay: string;
    priceFromAED?: number;
    priceBasis?: string;
  };
  overview: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    pillars: { title: string; description: string }[];
  };
  packages?: ExperiencePackage[];
  inclusions: string[];
  exclusions: string[];
  itinerary: {
    stage: string;
    title: string;
    description: string;
  }[];
  gallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
  faqs: FaqItem[];
  relatedSlugs: string[];
  safetyNotice?: string;
}
