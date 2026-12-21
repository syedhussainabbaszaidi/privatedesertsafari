import type { RelatedCardSummary } from "@/components/templates/ExperienceTemplate";
import type { ExperienceData } from "./types";
import { DINING_EXPERIENCES } from "./dining";
import { EVENT_EXPERIENCES } from "./events";

export const ALL_EXPERIENCES: Record<string, ExperienceData> = {
  ...DINING_EXPERIENCES,
  ...EVENT_EXPERIENCES,
};

export const ALL_EXPERIENCE_SLUGS = Object.keys(ALL_EXPERIENCES);

const FALLBACK_SUMMARIES: Record<string, RelatedCardSummary> = {
  "birthday-anniversary-desert-dinner-dubai": {
    slug: "birthday-anniversary-desert-dinner-dubai",
    categoryLabel: "Celebrations",
    h1: "Birthdays & Anniversaries",
    lead: "Milestone desert dinners styled around your guests, cake, lighting, and evening pace.",
    hero: {
      src: "/images/opt/about-celebration.webp",
      alt: "Milestone desert dinner celebration in Dubai",
    },
  },
  "corporate-desert-events-dubai": {
    slug: "corporate-desert-events-dubai",
    categoryLabel: "Corporate Events",
    h1: "Corporate Desert Events",
    lead: "Executive dinners, retreats, and private desert hospitality tailored to your brief.",
    hero: {
      src: "/images/opt/about-event-setup.webp",
      alt: "Corporate desert event lounge setup in Dubai",
    },
  },
  "evening-desert-safari": {
    slug: "evening-desert-safari",
    categoryLabel: "Desert Adventures",
    h1: "Evening Desert Safari",
    lead: "Golden-hour 4x4 dune bashing across Lahbab's red dunes with camel ride and BBQ dinner.",
    hero: {
      src: "/images/opt/evening-desert-safari.webp",
      alt: "Evening desert safari in Dubai at sunset",
    },
    priceFromAED: 99,
  },
  "overnight-desert-safari": {
    slug: "overnight-desert-safari",
    categoryLabel: "Desert Adventures",
    h1: "Overnight Desert Safari",
    lead: "Extend your desert evening into a quiet overnight stay beneath the stars with morning breakfast.",
    hero: {
      src: "/images/opt/overnight-desert-safari.webp",
      alt: "Overnight desert safari camp beneath Dubai's night sky",
    },
    priceFromAED: 299,
  },
};

export function getExperienceBySlug(slug: string): ExperienceData | undefined {
  return ALL_EXPERIENCES[slug];
}

export function getRelatedSummaries(slugs: string[]): RelatedCardSummary[] {
  return slugs
    .map((slug): RelatedCardSummary | undefined => {
      const exp = ALL_EXPERIENCES[slug];
      if (exp) {
        return {
          slug: exp.slug,
          categoryLabel: exp.categoryLabel,
          h1: exp.h1,
          lead: exp.lead,
          hero: exp.hero,
          priceFromAED: exp.facts.priceFromAED,
        };
      }
      return FALLBACK_SUMMARIES[slug];
    })
    .filter((item): item is RelatedCardSummary => Boolean(item));
}
