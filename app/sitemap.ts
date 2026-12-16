import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/pages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return getAllSlugs().map(slug => ({
    url: "https://syedhussainabbaszaidi.github.io/privatedesertsafari" + (slug.length ? "/" + slug.join("/") + "/" : "/"),
    changeFrequency: "weekly",
    priority: slug.length ? 0.75 : 1
  }));
}
