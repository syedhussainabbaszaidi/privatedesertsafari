/**
 * Planned URL redirects for thin/duplicate legacy routes as each parent page
 * is migrated in Phase 2.
 *
 * - On GitHub Pages: `scripts/write-redirects.mjs` can emit meta-refresh + canonical stubs.
 * - On Vercel: import this array directly into `next.config.ts` `redirects()` for HTTP 308s.
 */
export interface RouteRedirect {
  from: string;
  to: string;
  priceKeptAED?: number;
  status: "planned" | "active";
}

export const ROUTE_REDIRECTS: RouteRedirect[] = [
  { from: "/dune-buggy-dubai-adventure/", to: "/buggy-ride/#dune-buggy", priceKeptAED: 490, status: "active" },
  { from: "/quad-bike-open-desert-tour/", to: "/quad-bike-ride/#open-desert", priceKeptAED: 260, status: "active" },
  { from: "/raptor-700cc-yamaha-ride/", to: "/quad-bike-ride/#raptor-700cc", priceKeptAED: 440, status: "active" },
  { from: "/desert-safari-quad-bike-combo/", to: "/evening-desert-safari/#quad-combo", priceKeptAED: 225, status: "active" },
  { from: "/vip-desert-safari/", to: "/evening-desert-safari/#vip", priceKeptAED: 169, status: "active" },
  { from: "/premium-red-dunes-safari/", to: "/evening-desert-safari/#red-dunes", priceKeptAED: 219, status: "active" },
  { from: "/extreme-dune-bashing-adventure/", to: "/evening-desert-safari/#dune-bashing", priceKeptAED: 179, status: "active" },
  { from: "/family-desert-safari-dubai/", to: "/evening-desert-safari/#family", priceKeptAED: 159, status: "active" },
  { from: "/private-desert-safari-family/", to: "/evening-desert-safari/#private-family", priceKeptAED: 680, status: "active" },
  { from: "/red-dunes-camel-safari/", to: "/evening-desert-safari/#red-dunes-camel", priceKeptAED: 175, status: "active" },
  { from: "/camel-desert-safari-dubai/", to: "/evening-desert-safari/#camel", priceKeptAED: 189, status: "active" },
  { from: "/sunrise-desert-safari-dubai/", to: "/morning-desert-safari/#sunrise", priceKeptAED: 165, status: "active" },
  { from: "/dubai-full-day-city-tour/", to: "/dubai-city-tour/#full-day", priceKeptAED: 99, status: "planned" },
  { from: "/abu-dhabi-grand-city-tour/", to: "/abu-dhabi-city-tour/#grand", priceKeptAED: 119, status: "planned" },
  { from: "/fossil-dunes-salt-lake-tour/", to: "/abu-dhabi-city-tour/#fossil-dunes", priceKeptAED: 620, status: "planned" },
  { from: "/oman-musandam-tour/", to: "/fujairah-east-coast-tour/", priceKeptAED: 630, status: "planned" },
  { from: "/ferrari-world-abu-dhabi/", to: "/tickets/#ferrari-world", priceKeptAED: 325, status: "planned" },
  { from: "/yas-waterworld-abu-dhabi/", to: "/tickets/#yas-waterworld", priceKeptAED: 275, status: "planned" },
  { from: "/louvre-museum-abu-dhabi/", to: "/tickets/#louvre", priceKeptAED: 65, status: "planned" },
  { from: "/warner-bros-world-abu-dhabi/", to: "/tickets/#warner-bros", priceKeptAED: 325, status: "planned" },
];

export const ACTIVE_REDIRECT_SLUGS = new Set(
  ROUTE_REDIRECTS.filter((r) => r.status === "active").map((r) =>
    r.from.replace(/^\/+|\/+$/g, "")
  )
);
