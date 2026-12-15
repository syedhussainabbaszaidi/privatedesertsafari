import type { Metadata } from "next";
import "./globals.css";
import TourChatbot from "@/components/TourChatbot";

export const metadata: Metadata = {
  metadataBase: new URL("https://smartpointtourism.com"),
  title: {
    default: "Dubai Desert Safari & UAE Tours | Smart Point Tourism",
    template: "%s | Smart Point Tourism Dubai"
  },
  description: "Book Dubai desert safaris, dune buggies, quad bikes, dhow cruises, city tours and UAE attraction tickets with Smart Point Tourism. Direct operator rates and convenient hotel pickup.",
  applicationName: "Smart Point Tourism",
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
        <link rel="stylesheet" href="/smartpointtourism/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/smartpointtourism/assets/css/fontawesome.min.css" />
        <link rel="stylesheet" href="/smartpointtourism/assets/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/smartpointtourism/css/style.css" />
        <link rel="stylesheet" href="/smartpointtourism/css/animations.css" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          "name": "Smart Point Tourism LLC",
          "url": "https://smartpointtourism.com/",
          "telephone": "+971504647655",
          "description": "Dubai tour operator offering desert safaris, dune buggy rides, quad biking, dhow cruises, city tours and attraction tickets.",
          "address": { "@type": "PostalAddress", "addressLocality": "Dubai", "addressCountry": "AE" },
          "areaServed": ["Dubai", "Abu Dhabi", "United Arab Emirates"]
        }) }} />
      </head>
      <body>
        {children}
        <TourChatbot />
      </body>
    </html>
  );
}
