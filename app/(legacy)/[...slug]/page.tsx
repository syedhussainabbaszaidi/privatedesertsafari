import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegacyPage from "@/components/LegacyPage";
import ChristmasRoute from "@/components/christmas/ChristmasRoute";
import { getLegacySlugs, getPage } from "@/lib/pages";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildTouristTripJsonLd,
  safeJsonLd,
} from "@/lib/seo";
import { SITE_CONFIG, SITE_ROOT_URL, canonicalUrl } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return getLegacySlugs().map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string[] }> };

function getHeroImage(html: string) {
  const heroBackground = (html.match(
    /<section\b[^>]*class=["'][^"']*\bphero\b[^"']*["'][^>]*style=["'][^"']*background-image:\s*url\(([^)]+)\)/i
  ) || [])[1];
  const heroSlide = (html.match(
    /<div\b[^>]*class=["'][^"']*\bhc-slide active\b[^"']*["'][^>]*>[\s\S]*?<img\b[^>]*src=["']([^"']+)["']/i
  ) || [])[1];
  return (heroBackground || heroSlide || "").replace(/^["']|["']$/g, "");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const routeSlug = slug.join("/");
  const page = getPage(routeSlug);
  if (!page) return {};

  const heroImage = getHeroImage(page.html);
  const socialImage =
    heroImage ||
    (page.html.match(/<img\b[^>]*>/gi) || [])
      .map((tag) => (tag.match(/\bsrc=["']([^"']+)["']/i) || [])[1])
      .find((src) => !!src && !/(logo|brand|icon|avatar)/i.test(src));

  return buildPageMetadata({
    path: `/${routeSlug}`,
    title: page.title,
    description: page.description,
    image: socialImage,
    imageAlt: page.title,
  });
}

export default async function LegacyRoutePage({ params }: Props) {
  const { slug } = await params;
  const routeSlug = slug.join("/");
  const page = getPage(routeSlug);
  if (!page) notFound();

  const heroImage = getHeroImage(page.html);
  const nonTourSlugs = new Set([
    "about",
    "blog",
    "book-now",
    "contact",
    "offers",
    "privacy-policy",
    "terms-and-conditions",
    "cancellation-refund-policy",
    "christmas-offers",
  ]);
  const isTourPage = slug.length === 1 && !nonTourSlugs.has(slug[0]);
  const pageUrl = canonicalUrl(`/${routeSlug}`);

  const webPageData = {
    "@context": "https://schema.org",
    "@type": slug.length === 1 && slug[0] === "blog" ? "CollectionPage" : "WebPage",
    name: page.title,
    description: page.description,
    url: pageUrl,
    inLanguage: SITE_CONFIG.language,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_CONFIG.name,
      url: `${SITE_ROOT_URL}/`,
    },
  };

  const cleanFaqText = (value: string) =>
    value
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&nbsp;/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const faqEntities = Array.from(
    page.html.matchAll(
      /<div class=["']faq-item["']>[\s\S]*?<button[^>]*>\s*<span>([\s\S]*?)<\/span>[\s\S]*?<div class=["']faq-inner["']>([\s\S]*?)<\/div>/gi
    )
  )
    .map((match) => ({
      question: cleanFaqText(match[1]),
      answer: cleanFaqText(match[2]),
    }))
    .filter((item) => item.question && item.answer);

  const faqData = buildFaqJsonLd(faqEntities);
  const touristTripData = isTourPage
    ? buildTouristTripJsonLd({
        name: page.title,
        description: page.description,
        path: `/${routeSlug}`,
      })
    : null;
  const breadcrumbData = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: page.title, path: `/${routeSlug}` },
  ]);

  return (
    <>
      {heroImage && (
        <link rel="preload" as="image" href={heroImage} fetchPriority="high" />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(webPageData) }}
      />
      {touristTripData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(touristTripData) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbData) }}
      />
      {faqData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(faqData) }}
        />
      )}
      {slug.length === 1 && slug[0] === "christmas-offers" ? (
        <ChristmasRoute html={page.html} scripts={page.scripts} />
      ) : (
        <LegacyPage html={page.html} scripts={page.scripts} />
      )}
    </>
  );
}
