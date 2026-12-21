import type { Metadata } from "next";
import {
  SITE_CONFIG,
  SITE_ROOT_URL,
  canonicalUrl,
  withBasePath,
} from "./site-config";

export interface PageSeoInput {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
}

/**
 * Builds Next.js Metadata with guaranteed non-doubled canonical URLs,
 * OpenGraph, and Twitter cards.
 */
export function buildPageMetadata({
  path,
  title,
  description,
  image,
  imageAlt,
  noIndex = false,
}: PageSeoInput): Metadata {
  const url = canonicalUrl(path);
  const resolvedImage = image
    ? /^https?:\/\//i.test(image)
      ? image
      : `${SITE_ROOT_URL}${withBasePath(image).replace(
          new RegExp(`^${SITE_ROOT_URL.replace(/^https?:\/\/[^/]+/, "")}`),
          ""
        )}`
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: SITE_CONFIG.locale,
      siteName: SITE_CONFIG.name,
      title,
      description,
      url,
      images: resolvedImage
        ? [{ url: resolvedImage, alt: imageAlt || title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: resolvedImage ? [resolvedImage] : undefined,
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    name: SITE_CONFIG.name,
    url: canonicalUrl("/"),
    telephone: SITE_CONFIG.contact.phoneE164,
    email: SITE_CONFIG.contact.email,
    description: SITE_CONFIG.defaultDescription,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.contact.address.street,
      addressLocality: SITE_CONFIG.contact.address.city,
      addressRegion: SITE_CONFIG.contact.address.region,
      addressCountry: SITE_CONFIG.contact.address.country,
    },
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "AdministrativeArea", name: "Abu Dhabi" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: canonicalUrl("/"),
    inLanguage: SITE_CONFIG.language,
  };
}

export function buildFaqJsonLd(items: { question: string; answer: string }[]) {
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  crumbs: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  };
}

export function buildTouristTripJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  priceFromAED?: number;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: opts.name,
    description: opts.description,
    url: canonicalUrl(opts.path),
    touristType: "Luxury travellers, couples, families and private groups",
    provider: {
      "@type": "TravelAgency",
      name: SITE_CONFIG.name,
      url: canonicalUrl("/"),
      telephone: SITE_CONFIG.contact.phoneE164,
    },
    ...(opts.priceFromAED
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "AED",
            price: String(opts.priceFromAED),
            availability: "https://schema.org/InStock",
            url: canonicalUrl(opts.path),
          },
        }
      : {}),
  };
}

/** Safe JSON-LD stringifier that prevents </script> injection. */
export function safeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
