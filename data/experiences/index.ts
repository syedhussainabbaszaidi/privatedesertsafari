import type { RelatedCardSummary } from "@/components/templates/ExperienceTemplate";
import type { ExperienceData } from "./types";
import { DINING_EXPERIENCES } from "./dining";
import { EVENT_EXPERIENCES } from "./events";
import { ADVENTURE_EXPERIENCES } from "./adventures";

export const ALL_EXPERIENCES: Record<string, ExperienceData> = {
  ...DINING_EXPERIENCES,
  ...EVENT_EXPERIENCES,
  ...ADVENTURE_EXPERIENCES,
};

export const ALL_EXPERIENCE_SLUGS = Object.keys(ALL_EXPERIENCES);

const FALLBACK_SUMMARIES: Record<string, RelatedCardSummary> = {
  "dubai-city-tour": {
    slug: "dubai-city-tour",
    categoryLabel: "City Tours",
    h1: "Dubai City Tour",
    lead: "Discover Old Dubai heritage, Jumeirah coastline, and modern skyline landmarks in one guided itinerary.",
    hero: {
      src: "/images/opt/dubai-city-tour.webp",
      alt: "Dubai city landmarks and skyline tour",
    },
    priceFromAED: 99,
  },
  "marina-cruise-dinner": {
    slug: "marina-cruise-dinner",
    categoryLabel: "Dhow Cruises",
    h1: "Dubai Marina Dhow Cruise Dinner",
    lead: "Evening dinner cruise along illuminated Dubai Marina towers with buffet dining and gentle breezes.",
    hero: {
      src: "/images/opt/dhow-cruise-marina.webp",
      alt: "Dubai Marina dhow cruise dinner along illuminated waterfront",
    },
    priceFromAED: 119,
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
