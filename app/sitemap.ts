import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { getAllSlugs } from "@/lib/pages";
export default function sitemap(): MetadataRoute.Sitemap {
  return getAllSlugs().map(slug => ({
    url: "https://smartpointtourism.com" + (slug.length ? "/" + slug.join("/") + "/" : "/"),
    lastModified: new Date("2026-12-15"),
    changeFrequency: "weekly",
    priority: slug.length ? 0.75 : 1
  }));
}
