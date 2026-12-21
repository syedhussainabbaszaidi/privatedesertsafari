export interface TicketAttraction {
  id: string;
  location: string;
  name: string;
  priceFromAED: number;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  whatsappText: string;
}

export const TICKET_ATTRACTIONS: TicketAttraction[] = [
  {
    id: "louvre",
    location: "Saadiyat Island · Abu Dhabi",
    name: "Louvre Museum Abu Dhabi",
    priceFromAED: 65,
    summary:
      "Walk beneath Jean Nouvel's iconic 'Rain of Light' dome and explore galleries spanning ancient civilisations to modern art.",
    highlights: [
      "General admission to permanent & temporary galleries",
      "Architectural waterfront dome & promenade access",
      "Optional round-trip private transport from Dubai",
    ],
    image: "/images/opt/louvre-museum.webp",
    imageAlt: "Louvre Museum Abu Dhabi architectural dome and waterfront",
    whatsappText:
      "Hello Private Desert Safari, I would like to book Louvre Museum Abu Dhabi tickets (from AED 65).",
  },
  {
    id: "yas-waterworld",
    location: "Yas Island · Abu Dhabi",
    name: "Yas Waterworld Abu Dhabi",
    priceFromAED: 275,
    summary:
      "Over 40 rides, slides, and Emirati pearl-diving themed water attractions designed for families and thrill seekers alike.",
    highlights: [
      "Full-day single-park admission pass",
      "Family splash zones, lazy rivers & high-speed slides",
      "Optional Yas Island multi-park or Dubai transfer add-on",
    ],
    image: "/images/opt/yas-water-world.webp",
    imageAlt: "Yas Waterworld Abu Dhabi water park slides and pools",
    whatsappText:
      "Hello Private Desert Safari, I would like to book Yas Waterworld Abu Dhabi tickets (from AED 275).",
  },
  {
    id: "ferrari-world",
    location: "Yas Island · Abu Dhabi",
    name: "Ferrari World Abu Dhabi",
    priceFromAED: 325,
    summary:
      "Home to Formula Rossa, Ferrari-inspired simulators, and indoor climate-controlled thrills on Yas Island.",
    highlights: [
      "Full-day single-park admission",
      "Record-breaking coasters & family Ferrari attractions",
      "Optional Fast Track or private Dubai transfer add-on",
    ],
    image: "/images/opt/ferrari-world.webp",
    imageAlt: "Ferrari World Abu Dhabi red roof and Yas Island attractions",
    whatsappText:
      "Hello Private Desert Safari, I would like to book Ferrari World Abu Dhabi tickets (from AED 325).",
  },
  {
    id: "warner-bros",
    location: "Yas Island · Abu Dhabi",
    name: "Warner Bros. World Abu Dhabi",
    priceFromAED: 325,
    summary:
      "Six fully air-conditioned indoor themed lands bringing Gotham City, Metropolis, and classic animation to life.",
    highlights: [
      "Full-day indoor theme park admission",
      "29 rides, shows & family character experiences",
      "Ideal year-round comfort for families with children",
    ],
    image: "/images/opt/warner-bros-world.webp",
    imageAlt: "Warner Bros. World Abu Dhabi indoor theme park",
    whatsappText:
      "Hello Private Desert Safari, I would like to book Warner Bros. World Abu Dhabi tickets (from AED 325).",
  },
];

export const TICKETS_FAQS = [
  {
    question: "Are attraction tickets confirmed immediately?",
    answer:
      "Share your preferred date, adult/child count, and park selection on WhatsApp. Our team confirms current availability, exact pricing, and ticket delivery before you pay.",
  },
  {
    question: "Can you bundle Yas Island park tickets with private transport from Dubai?",
    answer:
      "Yes. Many families pair Ferrari World, Warner Bros. World, or Yas Waterworld with a private round-trip Dubai vehicle so everyone travels comfortably at their own schedule.",
  },
  {
    question: "Are multi-park Yas Island passes available?",
    answer:
      "Yes — ask about 2-park or multi-day Yas Island passes if you plan to combine Ferrari World, Warner Bros. World, Yas Waterworld, or SeaWorld.",
  },
];
