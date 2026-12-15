import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegacyPage from "@/components/LegacyPage";\nimport ChristmasRoute from "@/components/christmas/ChristmasRoute";
import { getAllSlugs, getPage } from "@/lib/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map(slug => ({ slug }));
}

type Props = { params: Promise<{ slug?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug = [] } = await params;
  const page = getPage(slug.join("/"));
  if (!page) return {};
  const canonicalPath = slug.length ? "/" + slug.join("/") + "/" : "/";
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: canonicalPath },
    openGraph: { title: page.title, description: page.description, url: canonicalPath, type: "website" },
    twitter: { card: "summary_large_image", title: page.title, description: page.description }
  };
}

export default async function Page({ params }: Props) {
  const { slug = [] } = await params;
  const page = getPage(slug.join("/"));
  if (!page) notFound();

  const tourSlugs = new Set([
    "abu-dhabi-city-tour", "buggy-ride", "deira-cruise-dinner", "dubai-city-tour",
    "evening-desert-safari", "hatta-dam-tour", "hummer-desert-safari",
    "marina-cruise-dinner", "morning-desert-safari", "oman-musandam-tour",
    "overnight-desert-safari", "quad-bike-ride", "tickets"
  ]);
  const isTourPage = slug.length === 1 && tourSlugs.has(slug[0]);
  const pageUrl = "https://smartpointtourism.com" + (slug.length ? "/" + slug.join("/") + "/" : "/");
  const structuredData = isTourPage ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": page.title,
    "description": page.description,
    "serviceType": page.title,
    "url": pageUrl,
    "provider": {
      "@type": "TravelAgency",
      "name": "Smart Point Tourism LLC",
      "url": "https://smartpointtourism.com/",
      "telephone": "+971504647655"
    },
    "areaServed": [
      { "@type": "City", "name": "Dubai" },
      { "@type": "AdministrativeArea", "name": "Abu Dhabi" },
      { "@type": "Country", "name": "United Arab Emirates" }
    ]
  } : null;
  const breadcrumbData = slug.length ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://smartpointtourism.com/" },
      { "@type": "ListItem", "position": 2, "name": page.title, "item": pageUrl }
    ]
  } : null;

  return (
    <>
      {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />}
      {breadcrumbData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c") }} />}
      {slug.length === 1 && slug[0] === "christmas-offers" ? (\n        <ChristmasRoute html={page.html} scripts={page.scripts} />\n      ) : (\n        <LegacyPage html={page.html} scripts={page.scripts} />\n      )}
    </>
  );
}
