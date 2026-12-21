import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/pages";
import { canonicalUrl } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const legacySlugs = getAllSlugs();
  const routes = new Set<string>([
    "/",
    "/desert-events-dubai/",
    "/desert-adventures-dubai/",
    "/uae-tours-cruises/",
    "/fujairah-east-coast-tour/",
  ]);

  for (const slug of legacySlugs) {
    if (slug.length) {
      routes.add(`/${slug.join("/")}/`);
    }
  }

  return Array.from(routes).map((route) => ({
    url: canonicalUrl(route),
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.75,
  }));
}
