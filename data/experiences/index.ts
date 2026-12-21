import type { RelatedCardSummary } from "@/components/templates/ExperienceTemplate";
import type { ExperienceData } from "./types";
import { DINING_EXPERIENCES } from "./dining";
import { EVENT_EXPERIENCES } from "./events";
import { ADVENTURE_EXPERIENCES } from "./adventures";
import { TOURS_CRUISES_EXPERIENCES } from "./tours-cruises";

export const ALL_EXPERIENCES: Record<string, ExperienceData> = {
  ...DINING_EXPERIENCES,
  ...EVENT_EXPERIENCES,
  ...ADVENTURE_EXPERIENCES,
  ...TOURS_CRUISES_EXPERIENCES,
};

export const ALL_EXPERIENCE_SLUGS = Object.keys(ALL_EXPERIENCES);

const FALLBACK_SUMMARIES: Record<string, RelatedCardSummary> = {};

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
