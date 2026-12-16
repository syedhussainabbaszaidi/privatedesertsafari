import type { Metadata } from "next";
import "./globals.css";
import TourChatbot from "@/components/TourChatbot";
import SitePreloader from "@/components/SitePreloader";

export const metadata: Metadata = {
  metadataBase: new URL("https://syedhussainabbaszaidi.github.io/smartpointtourism/"),
  title: {
    default: "Dubai Desert Safari & UAE Tours | Smart Point Tourism",
    template: "%s"
  },
  description: "Book Dubai desert safaris, dune buggies, quad bikes, dhow cruises, city tours and UAE attraction tickets with Smart Point Tourism. Tour-specific pickup options, clear quotations and direct booking assistance.",
  applicationName: "Smart Point Tourism",
  icons: { icon: [{ url: "/smartpointtourism/assets/images/logo/cropped-WhatsApp-Image-2023-03-15-at-2.08.16-PM-32x32.jpeg", type: "image/jpeg", sizes: "32x32" }, { url: "/smartpointtourism/assets/images/logo/cropped-WhatsApp-Image-2023-03-15-at-2.08.16-PM-192x192.jpeg", type: "image/jpeg", sizes: "192x192" }], apple: "/smartpointtourism/assets/images/logo/cropped-WhatsApp-Image-2023-03-15-at-2.08.16-PM-180x180.jpeg" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Smart Point Tourism",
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
        <link rel="stylesheet" href="/smartpointtourism/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/smartpointtourism/assets/css/fontawesome.min.css" />
        <link rel="stylesheet" href="/smartpointtourism/assets/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/smartpointtourism/css/style.css?v=20261216-outfitrestore1" />
        <link rel="stylesheet" href="/smartpointtourism/css/animations.css" />
        <link rel="stylesheet" href="/smartpointtourism/css/reference-polish.css?v=20261216-topbarremove1" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          "name": "Smart Point Tourism LLC",
          "url": "https://syedhussainabbaszaidi.github.io/smartpointtourism/",
          "telephone": "+971504647655",
          "description": "Dubai tour operator offering desert safaris, dune buggy rides, quad biking, dhow cruises, city tours and attraction tickets.",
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
