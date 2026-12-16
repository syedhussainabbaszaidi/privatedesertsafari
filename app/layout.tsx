import type { Metadata } from "next";
import "./globals.css";
import TourChatbot from "@/components/TourChatbot";
import SitePreloader from "@/components/SitePreloader";

export const metadata: Metadata = {
  metadataBase: new URL("https://syedhussainabbaszaidi.github.io/privatedesertsafari/"),
  title: {
    default: "Dubai Desert Safari Experiences | Private Desert Safari",
    template: "%s"
  },
  description: "Book private Dubai desert safari experiences, dune buggy rides and desert adventures with Private Desert Safari. Clear quotations and direct booking assistance.",
  applicationName: "Private Desert Safari",
  icons: { icon: "/privatedesertsafari/favicon.svg" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Private Desert Safari",
    locale: "en_AE"
  },
  twitter: { card: "summary_large_image" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" />
        <link rel="stylesheet" href="/privatedesertsafari/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/privatedesertsafari/assets/css/fontawesome.min.css" />
        <link rel="stylesheet" href="/privatedesertsafari/assets/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/privatedesertsafari/css/style.css?v=20261216-outfitrestore1" />
        <link rel="stylesheet" href="/privatedesertsafari/css/animations.css" />
        <link rel="stylesheet" href="/privatedesertsafari/css/reference-polish.css?v=20261216-topbarremove1" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          "name": "Private Desert Safari",
          "url": "https://syedhussainabbaszaidi.github.io/privatedesertsafari/",
          "telephone": "+971556595007",
          "description": "Private Dubai desert safari experiences, dune buggy rides and desert adventures.",
          "email": "info@smartpointtourism.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Al Zarooni Building, Office #02, 34A St, Hor Al Anz",
            "addressLocality": "Dubai",
            "addressRegion": "Dubai",
            "addressCountry": "AE"
          },
          "areaServed": ["Dubai", "Abu Dhabi", "United Arab Emirates"]
        }) }} />
      </head>
      <body>
        <SitePreloader />
        {children}
        <TourChatbot />
      </body>
    </html>
  );
}
