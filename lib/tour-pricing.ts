export type TourPrice = { slug: string; name: string; priceAED: number; category: string };
export const TOUR_PRICING: TourPrice[] = [
  { slug: "evening-desert-safari", name: "Evening Desert Safari Dubai", priceAED: 99, category: "Desert Safari" },
  { slug: "morning-desert-safari", name: "Morning Desert Safari Dubai", priceAED: 139, category: "Desert Safari" },
  { slug: "overnight-desert-safari", name: "Overnight Desert Safari Dubai", priceAED: 299, category: "Desert Safari" },
  { slug: "vip-desert-safari", name: "VIP Desert Safari Experience", priceAED: 169, category: "Desert Safari" },
  { slug: "private-desert-safari-family", name: "Private Desert Safari for Family", priceAED: 680, category: "Desert Safari" },
  { slug: "premium-red-dunes-safari", name: "Premium Red Dunes Safari", priceAED: 219, category: "Desert Safari" },
  { slug: "buggy-ride", name: "Can-Am Maverick X3 Buggy", priceAED: 750, category: "Buggy" },
  { slug: "dune-buggy-dubai-adventure", name: "Dune Buggy Dubai Adventure", priceAED: 490, category: "Buggy" },
  { slug: "desert-safari-quad-bike-combo", name: "Desert Safari & Quad Bike", priceAED: 225, category: "Combo" },
  { slug: "quad-bike-open-desert-tour", name: "Quad Bike Open Desert Tour", priceAED: 260, category: "Quad Bike" },
  { slug: "raptor-700cc-yamaha-ride", name: "Raptor 700CC Yamaha Ride", priceAED: 440, category: "Quad Bike" },
  { slug: "extreme-dune-bashing-adventure", name: "Extreme Dune Bashing Adventure", priceAED: 179, category: "Desert Safari" },
  { slug: "family-desert-safari-dubai", name: "Family Desert Safari Dubai", priceAED: 159, category: "Desert Safari" },
  { slug: "hummer-desert-safari", name: "Hummer H2 Desert Safari Dubai", priceAED: 799, category: "Desert Safari" },
  { slug: "red-dunes-camel-safari", name: "Red Dunes & Camel Safari", priceAED: 175, category: "Desert Safari" },
  { slug: "sunrise-desert-safari-dubai", name: "Sunrise Desert Safari Dubai", priceAED: 165, category: "Desert Safari" },
  { slug: "camel-desert-safari-dubai", name: "Camel Desert Safari Dubai", priceAED: 189, category: "Desert Safari" },
  { slug: "ferrari-world-abu-dhabi", name: "Ferrari World Abu Dhabi", priceAED: 325, category: "Tickets" },
  { slug: "yas-waterworld-abu-dhabi", name: "Yas Waterworld Abu Dhabi", priceAED: 275, category: "Tickets" },
  { slug: "louvre-museum-abu-dhabi", name: "Louvre Museum Abu Dhabi", priceAED: 65, category: "Tickets" },
  { slug: "warner-bros-world-abu-dhabi", name: "Warner Bros. World Abu Dhabi", priceAED: 325, category: "Tickets" },
  { slug: "marina-cruise-dinner", name: "Dubai Marina Dhow Cruise Dinner", priceAED: 119, category: "Cruise" },
  { slug: "dubai-helicopter-skyline-tour", name: "Dubai Helicopter Skyline Tour", priceAED: 660, category: "Aerial" },
  { slug: "hot-air-balloon-dubai", name: "Hot Air Balloon Dubai", priceAED: 980, category: "Aerial" },
  { slug: "dubai-full-day-city-tour", name: "Dubai Full-Day City Tour", priceAED: 99, category: "City Tour" },
  { slug: "abu-dhabi-grand-city-tour", name: "Abu Dhabi Grand City Tour", priceAED: 119, category: "City Tour" },
  { slug: "hatta-dam-tour", name: "Hatta Mountain & Dam Tour", priceAED: 599, category: "City Tour" },
  { slug: "oman-musandam-tour", name: "Fujairah East Coast City Tour", priceAED: 630, category: "City Tour" },
  { slug: "fossil-dunes-salt-lake-tour", name: "Fossil Dunes & Salt Lake Tour", priceAED: 620, category: "City Tour" }
];
export const MENU_PRICE_OVERRIDES: Record<string, number> = {
  "Hummer H2 Desert Safari": 799,
  "Dubai City Tour": 99,
  "Abu Dhabi &amp; Fossil Dunes": 620,
  "Hatta Mountain &amp; Dam": 599,
  "Fujairah East Coast Tour": 630
};
