import type { MetadataRoute } from "next";
import { ALL_EXPERIENCE_SLUGS } from "@/data/experiences";
import { BLOG_POSTS } from "@/data/blog";
import { canonicalUrl } from "@/lib/site-config";

export const dynamic = "force-static";

const STATIC_ROUTES = [
  "/",
  "/luxury-desert-dining-dubai/",
  "/desert-events-dubai/",
  "/desert-adventures-dubai/",
  "/uae-tours-cruises/",
  "/tickets/",
  "/blog/",
  "/about/",
  "/contact/",
  "/book-now/",
  "/privacy-policy/",
  "/terms-and-conditions/",
  "/cancellation-refund-policy/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const experienceRoutes = ALL_EXPERIENCE_SLUGS.map((slug) => `/${slug}/`);
  const blogRoutes = BLOG_POSTS.map((post) => `/blog/${post.slug}/`);

  const allRoutes = [
    ...STATIC_ROUTES,
    ...experienceRoutes,
    ...blogRoutes,
  ];

  return allRoutes.map((route) => ({
    url: canonicalUrl(route),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority:
      route === "/"
        ? 1.0
        : route.startsWith("/luxury-desert-dining") ||
            route.startsWith("/desert-events") ||
            route.startsWith("/desert-adventures") ||
            route.startsWith("/uae-tours-cruises")
          ? 0.9
          : 0.75,
  }));
}
