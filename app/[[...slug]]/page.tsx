import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegacyPage from "@/components/LegacyPage";
import ChristmasRoute from "@/components/christmas/ChristmasRoute";
import { getAllSlugs, getPage } from "@/lib/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map(slug => ({ slug }));
}

type Props = { params: Promise<{ slug?: string[] }> };

function getHeroImage(html: string) {
  const heroBackground = (html.match(/<section\b[^>]*class=["'][^"']*\bphero\b[^"']*["'][^>]*style=["'][^"']*background-image:\s*url\(([^)]+)\)/i) || [])[1];
  const heroSlide = (html.match(/<div\b[^>]*class=["'][^"']*\bhc-slide active\b[^"']*["'][^>]*>[\s\S]*?<img\b[^>]*src=["']([^"']+)["']/i) || [])[1];
  return (heroBackground || heroSlide || "").replace(/^["']|["']$/g, "");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug = [] } = await params;
  const page = getPage(slug.join("/"));
  if (!page) return {};
  const canonicalPath = slug.length ? "/privatedesertsafari/" + slug.join("/") + "/" : "/privatedesertsafari/";
  const heroImage = getHeroImage(page.html);
  const socialImage = heroImage || (page.html.match(/<img\b[^>]*>/gi) || [])
    .map(tag => (tag.match(/\bsrc=["']([^"']+)["']/i) || [])[1])
    .find(src => !!src && !/(logo|brand|icon|avatar)/i.test(src));
  const imageUrl = socialImage ? new URL(socialImage, "https://syedhussainabbaszaidi.github.io/privatedesertsafari/").toString() : undefined;
  const image = imageUrl ? [{ url: imageUrl, alt: page.title }] : undefined;

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonicalPath,
      type: "website",
      images: image
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: imageUrl ? [imageUrl] : undefined
    }
  };
}

export default async function Page({ params }: Props) {
  const { slug = [] } = await params;
  const page = getPage(slug.join("/"));
  if (!page) notFound();
  const heroImage = getHeroImage(page.html);

  const nonTourSlugs = new Set([
    "about", "blog", "book-now", "contact", "offers",
    "privacy-policy", "terms-and-conditions", "cancellation-refund-policy",
    "christmas-offers"
  ]);
  const isTourPage = slug.length === 1 && !nonTourSlugs.has(slug[0]);
  const pageUrl = "https://syedhussainabbaszaidi.github.io/privatedesertsafari" + (slug.length ? "/" + slug.join("/") + "/" : "/");
  const webPageData = {
    "@context": "https://schema.org",
    "@type": slug.length === 1 && slug[0] === "blog" ? "CollectionPage" : "WebPage",
    "name": page.title,
    "description": page.description,
    "url": pageUrl,
    "inLanguage": "en-AE",
    "isPartOf": {
      "@type": "WebSite",
      "name": "Private Desert Safari",
      "url": "https://syedhussainabbaszaidi.github.io/privatedesertsafari/"
    },
    "publisher": {
      "@type": "TravelAgency",
      "name": "Private Desert Safari",
      "url": "https://syedhussainabbaszaidi.github.io/privatedesertsafari/"
    }
  };
  const structuredData = isTourPage ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": page.title,
    "description": page.description,
    "serviceType": page.title,
    "url": pageUrl,
    "provider": {
      "@type": "TravelAgency",
      "name": "Private Desert Safari",
      "url": "https://syedhussainabbaszaidi.github.io/privatedesertsafari/",
      "telephone": "+971556595007"
    },
    "areaServed": [
      { "@type": "City", "name": "Dubai" },
      { "@type": "AdministrativeArea", "name": "Abu Dhabi" },
      { "@type": "Country", "name": "United Arab Emirates" }
    ]
  } : null;
  const cleanFaqText = (value: string) => value.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const faqEntities = Array.from(page.html.matchAll(/<div class=["']faq-item["']>[\s\S]*?<button[^>]*>\s*<span>([\s\S]*?)<\/span>[\s\S]*?<div class=["']faq-inner["']>([\s\S]*?)<\/div>/gi))
    .map(match => ({ question: cleanFaqText(match[1]), answer: cleanFaqText(match[2]) }))
    .filter(item => item.question && item.answer);
  const faqData = faqEntities.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqEntities.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": { "@type": "Answer", "text": item.answer }
    }))
  } : null;
  const touristTripData = isTourPage ? {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": page.title,
    "description": page.description,
    "url": pageUrl,
    "touristType": "Dubai and United Arab Emirates tours and experiences"
  } : null;
  const breadcrumbData = slug.length ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://syedhussainabbaszaidi.github.io/privatedesertsafari/" },
      { "@type": "ListItem", "position": 2, "name": page.title, "item": pageUrl }
    ]
  } : null;

  return (
    <>
      {heroImage && <link rel="preload" as="image" href={heroImage} fetchPriority="high" />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageData).replace(/</g, "\\u003c") }} />
      {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />}
      {touristTripData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(touristTripData).replace(/</g, "\\u003c") }} />}
      {breadcrumbData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c") }} />}
      {faqData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData).replace(/</g, "\\u003c") }} />}
      {slug.length === 1 && slug[0] === "christmas-offers" ? (
        <ChristmasRoute html={page.html} scripts={page.scripts} />
      ) : (
        <LegacyPage html={page.html} scripts={page.scripts} />
      )}
    </>
  );
}
