import type { Metadata } from "next";
import "./globals.css";
import TourChatbot from "@/components/TourChatbot";
import ExperienceMotion from "@/components/ExperienceMotion";

export const metadata: Metadata = {
  metadataBase: new URL("https://syedhussainabbaszaidi.github.io/privatedesertsafari/"),
  title: {
    default: "Luxury Desert Dining & Private Events in Dubai | Private Desert Safari",
    template: "%s"
  },
  description: "Discover private desert dining, romantic celebrations, VIP desert camps and bespoke events in Dubai. Request a tailored quotation from Private Desert Safari.",
  applicationName: "Private Desert Safari",
  icons: { icon: "/privatedesertsafari/assets/images/logo/private-desert-safari-icon.svg" },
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
        <link rel="stylesheet" href="/privatedesertsafari/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/privatedesertsafari/assets/css/fontawesome.min.css" />
        <link rel="stylesheet" href="/privatedesertsafari/assets/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/privatedesertsafari/css/style.css?v=20261216-outfitrestore1" />
        <link rel="stylesheet" href="/privatedesertsafari/css/animations.css" />
        <link rel="stylesheet" href="/privatedesertsafari/css/reference-polish.css?v=20261216-topbarremove1" />
        <link rel="stylesheet" href="/privatedesertsafari/css/premium-brand.css?v=20261217-premium2" />
        <link rel="stylesheet" href="/privatedesertsafari/css/home-redesign.css?v=20261217-v1" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          "name": "Private Desert Safari",
          "url": "https://syedhussainabbaszaidi.github.io/privatedesertsafari/",
          "telephone": "+971556595007",
          "description": "Private desert dining, celebrations and curated UAE experiences in Dubai.",
          "email": "info@privatedesertsafari.ae",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Al Zarooni Building, Office #02, 34A St, Hor Al Anz",
            "addressLocality": "Dubai",
            "addressRegion": "Dubai",
            "addressCountry": "AE"
          },
          "areaServed": ["Dubai", "Abu Dhabi", "United Arab Emirates"]
        }) }} />
              <link rel="stylesheet" href="/privatedesertsafari/css/premium-refresh.css?v=20261217-v1" />
        <link rel="stylesheet" href="/privatedesertsafari/css/pds-total-redesign.css?v=20261217-v2" />
        <link rel="stylesheet" href="/privatedesertsafari/css/gilroy-font.css?v=20261217-v1" />
        <link rel="stylesheet" href="/privatedesertsafari/css/inner-pages-premium.css?v=20261217-v1" />
        <link rel="stylesheet" href="/privatedesertsafari/css/three-motion.css?v=20261217-v1" />
        <link rel="stylesheet" href="/privatedesertsafari/css/oceanfye-reference.css?v=20261217-v1" />
        <link rel="stylesheet" href="/privatedesertsafari/css/mobile-drawer-fix.css?v=20261217-v10" />
      </head>
      <body>
        {children}
        <TourChatbot />
        <ExperienceMotion />
      </body>
    </html>
  );
}
