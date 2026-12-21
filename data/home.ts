export interface HeroSlide {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  whatsappText: string;
  image: string;
  imageAlt: string;
}

export interface CategoryTile {
  id: string;
  label: string;
  tagline: string;
  href: string;
  image: string;
  imageAlt: string;
  priceFromAED?: number;
}

export interface HomeExperienceCard {
  id: string;
  category: string;
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  priceFromAED?: number;
  priceBasis?: string;
  meta?: string;
}

export const HOME_HERO_SLIDES: HeroSlide[] = [
  {
    id: "private-dinner",
    label: "Private Dinner",
    eyebrow: "Private Desert Dining · Dubai",
    title: "Luxury Private Desert Dinner in Dubai",
    description:
      "A secluded lantern-lit table in the quiet of Dubai's dunes — tailored around your menu, pacing, and written proposal before you pay.",
    ctaLabel: "Explore Experiences",
    ctaHref: "#celebrating",
    whatsappText:
      "Hello Private Desert Safari, I would like to plan a Luxury Private Desert Dinner in Dubai.",
    image: "/images/opt/hero-private-dinner.webp",
    imageAlt:
      "Private Desert Dinner in Dubai styled with warm lanterns and carpets among sand dunes",
  },
  {
    id: "romantic-proposal",
    label: "Romance & Proposals",
    eyebrow: "For Two · Dubai Dunes",
    title: "Candlelit Romance & Desert Proposals",
    description:
      "Discreet sunset coordination, intimate candlelit dining for two, and serene desert horizons for proposals and anniversaries.",
    ctaLabel: "Explore Romance",
    ctaHref: "/romantic-desert-dinner-dubai/",
    whatsappText:
      "Hello Private Desert Safari, I would like to plan a Romantic Dinner or Desert Proposal in Dubai.",
    image: "/images/opt/hero-romantic-dinner.webp",
    imageAlt:
      "Romantic candlelit desert dinner table for two beneath the Dubai night sky",
  },
  {
    id: "adventure-safari",
    label: "Desert Safari",
    eyebrow: "Lahbab Red Dunes · Dubai",
    title: "Golden-Hour Red Dunes Desert Safari",
    description:
      "4x4 red-dune drives, Can-Am buggies, quad bikes, and evening desert camp dining with transparent starting rates in AED.",
    ctaLabel: "Explore Adventures",
    ctaHref: "/desert-adventures-dubai/",
    whatsappText:
      "Hello Private Desert Safari, I would like to book an Evening Desert Safari or Buggy experience in Dubai.",
    image: "/images/opt/evening-desert-safari.webp",
    imageAlt:
      "4x4 vehicle crossing golden-hour Lahbab red dunes on a Dubai desert safari",
  },
];

export const QUICK_ENQUIRY_OPTIONS = [
  "Private Desert Dinner",
  "Romantic Dinner for Two",
  "Desert Proposal Dinner",
  "VIP Desert Camp Dining",
  "Birthday / Anniversary Dinner",
  "Corporate / Gala Desert Event",
  "Evening Desert Safari (From AED 99)",
  "Can-Am / Dune Buggy (From AED 490)",
  "Quad Bike / Raptor 700CC (From AED 140)",
  "Dubai / Abu Dhabi City Tour",
] as const;

export const HOME_CATEGORIES: CategoryTile[] = [
  {
    id: "romantic-dinner",
    label: "Romantic Dinner",
    tagline: "Candlelit table for two",
    href: "/romantic-desert-dinner-dubai/",
    image: "/images/opt/hero-romantic-dinner.webp",
    imageAlt: "Romantic desert dinner for two in Dubai",
  },
  {
    id: "proposal",
    label: "Desert Proposal",
    tagline: "Discreet sunset reveal",
    href: "/desert-proposal-dinner-dubai/",
    image: "/images/opt/desert-proposal-setup.webp",
    imageAlt: "Lantern-lit desert proposal dinner setup in Dubai",
  },
  {
    id: "private-dinner",
    label: "Private Dinner",
    tagline: "Secluded dune dining",
    href: "/private-desert-dinner-dubai/",
    image: "/images/opt/hero-private-dinner.webp",
    imageAlt: "Private desert dinner table styled in Dubai",
  },
  {
    id: "birthday-anniversary",
    label: "Birthday & Anniversary",
    tagline: "Milestone evenings",
    href: "/birthday-anniversary-desert-dinner-dubai/",
    image: "/images/opt/birthday-anniversary-desert.webp",
    imageAlt: "Candlelit outdoor celebration table styled for a birthday or anniversary in Dubai",
  },
  {
    id: "corporate-gala",
    label: "Corporate & Gala",
    tagline: "Executive & group events",
    href: "/desert-events-dubai/",
    image: "/images/opt/corporate-desert-events.webp",
    imageAlt: "Corporate desert event and hospitality deck in the Dubai desert reserve",
  },
  {
    id: "desert-safari",
    label: "Desert Safari",
    tagline: "Lahbab red dunes",
    href: "/evening-desert-safari/",
    image: "/images/opt/evening-desert-safari.webp",
    imageAlt: "Evening desert safari in Dubai Lahbab red dunes",
    priceFromAED: 99,
  },
  {
    id: "dune-buggy",
    label: "Dune Buggy",
    tagline: "Can-Am self-drive",
    href: "/buggy-ride/",
    image: "/images/opt/dune-buggy-dubai.webp",
    imageAlt: "Can-Am dune buggy driving over red dunes in Dubai",
    priceFromAED: 490,
  },
  {
    id: "quad-bike",
    label: "Quad Bike",
    tagline: "350CC & Raptor 700CC",
    href: "/quad-bike-ride/",
    image: "/images/opt/quad-bike-tour.webp",
    imageAlt: "Quad bike tour across open Dubai desert dunes",
    priceFromAED: 140,
  },
];

export const HOME_SIGNATURE_EXPERIENCES: HomeExperienceCard[] = [
  {
    id: "private-dining",
    category: "Signature Dining",
    title: "Private Desert Dinner in Dubai",
    description:
      "Your own secluded desert table with tailored menu direction, warm lantern lighting, and clear written inclusions before you confirm.",
    href: "/private-desert-dinner-dubai/",
    image: "/images/opt/hero-private-dinner.webp",
    imageAlt: "Private desert dinner table styled with lanterns in Dubai",
    meta: "Evening · Tailored Written Proposal",
  },
  {
    id: "romantic-dinner",
    category: "For Two",
    title: "Romantic Desert Dinner",
    description:
      "Soft candlelight, quiet dunes, and unhurried service shaped around anniversaries, honeymoons, and meaningful nights together.",
    href: "/romantic-desert-dinner-dubai/",
    image: "/images/opt/hero-romantic-dinner.webp",
    imageAlt: "Romantic candlelit desert dinner for two beneath Dubai stars",
    meta: "Designed for 2 Guests · Dubai",
  },
  {
    id: "vip-camp",
    category: "Exclusive Camp",
    title: "VIP Desert Camp Dining",
    description:
      "Elevated lounge seating, dedicated camp hospitality, and curated dining for families, VIP groups, and private celebrations.",
    href: "/vip-desert-camp-dining-dubai/",
    image: "/images/opt/hero-vip-camp.webp",
    imageAlt: "VIP desert camp lounge and private hospitality in Dubai",
    meta: "Families & Private Groups",
  },
  {
    id: "desert-weddings",
    category: "Celebrations",
    title: "Desert Weddings & Receptions",
    description:
      "Intimate sunset vows and open-air receptions under the Dubai desert sky, coordinated around your guest count and timeline.",
    href: "/desert-weddings-dubai/",
    image: "/images/opt/desert-wedding-dubai.webp",
    imageAlt: "Luxury outdoor desert wedding reception setup in Dubai",
    meta: "Bespoke Event Proposal",
  },
  {
    id: "evening-safari",
    category: "Lahbab Red Dunes",
    title: "Evening & VIP Desert Safari",
    description:
      "Golden-hour 4x4 dune driving, sandboarding, camel riding, and evening BBQ camp dining — shared, VIP, or private 4x4.",
    href: "/evening-desert-safari/",
    image: "/images/opt/evening-desert-safari.webp",
    imageAlt: "Evening desert safari crossing Lahbab red dunes at sunset",
    priceFromAED: 99,
    meta: "Approx. 6 Hours · Dubai",
  },
];

export const HOME_DIFFERENCE = {
  eyebrow: "The Private Desert Difference",
  title: "Planned With Clarity, Hosted With Care",
  lead: "No vague promises or hidden add-ons — just direct Dubai planning and a written quotation you can review calmly.",
  pillars: [
    {
      icon: "shield" as const,
      title: "Clear Written Proposals",
      description:
        "Every inclusion, transfer option, and price basis (per person or per vehicle) is confirmed in writing before payment.",
    },
    {
      icon: "sparkles" as const,
      title: "Tailored to Your Occasion",
      description:
        "From secluded tables for two to private family camps and corporate groups, setups are matched to your brief.",
    },
    {
      icon: "whatsapp" as const,
      title: "Direct 24/7 Dubai Team",
      description:
        "Speak directly with our local coordinators on WhatsApp or phone — never a generic call centre.",
    },
    {
      icon: "map" as const,
      title: "Curated UAE Settings",
      description:
        "Handpicked Lahbab red dunes, private desert settings, and UAE day itineraries across Dubai, Abu Dhabi, Hatta, and Fujairah.",
    },
  ],
};

export const HOME_GALLERY = {
  eyebrow: "Visual Gallery",
  title: "From Golden Hour to Starlit Dunes",
  lead: "Tap any photograph to explore the atmosphere of our Dubai desert dining, camps, and dune adventures.",
  items: [
    {
      src: "/images/opt/hero-private-dinner.webp",
      alt: "Private desert dinner table illuminated by warm lanterns in Dubai",
      caption: "Private Desert Dining",
    },
    {
      src: "/images/opt/hero-romantic-dinner.webp",
      alt: "Romantic candlelit dinner for two in the Dubai desert",
      caption: "Romantic Evenings for Two",
    },
    {
      src: "/images/opt/hero-vip-camp.webp",
      alt: "VIP desert camp prepared for private evening hospitality in Dubai",
      caption: "VIP Desert Camp",
    },
    {
      src: "/images/opt/evening-desert-safari.webp",
      alt: "4x4 desert safari crossing Lahbab red sand dunes at sunset",
      caption: "Lahbab Golden Hour",
    },
    {
      src: "/images/opt/overnight-desert-safari.webp",
      alt: "Quiet desert camp glowing beneath a clear Dubai night sky",
      caption: "Under the Night Sky",
    },
    {
      src: "/images/opt/dune-buggy-dubai.webp",
      alt: "Can-Am dune buggy carving across Dubai red desert dunes",
      caption: "Open-Dune Adventures",
    },
  ],
};

export const HOME_PROCESS = {
  eyebrow: "How Booking Works",
  title: "Four Calm Steps to Your Desert Evening",
  lead: "No complex checkout or guesswork — tell us what you have in mind and review your written proposal first.",
  steps: [
    {
      step: "Step 01",
      title: "Pick Your Experience",
      description:
        "Choose private dining, a proposal, a celebration, or a desert safari — or ask us to recommend the right fit.",
    },
    {
      step: "Step 02",
      title: "Share Date & Guests",
      description:
        "Send your preferred date, guest count, Dubai hotel area, and any menu or styling preferences on WhatsApp.",
    },
    {
      step: "Step 03",
      title: "Review Written Proposal",
      description:
        "Receive confirmed availability, exact inclusions, transfer options, and transparent pricing before paying.",
    },
    {
      step: "Step 04",
      title: "Enjoy Your Occasion",
      description:
        "Our local Dubai team handles setup and timing so you arrive at golden hour and enjoy every moment.",
    },
  ],
  ctaLabel: "Start Your Proposal",
  ctaHref: "/book-now/",
};

export const HOME_ADVENTURES_CAROUSEL: HomeExperienceCard[] = [
  {
    id: "evening-safari",
    category: "Desert Safari",
    title: "Evening Desert Safari",
    description:
      "Lahbab red-dune 4x4 drive, sunset stop, camel ride, and BBQ camp dinner. Standard, VIP, and Private 4x4 options.",
    href: "/evening-desert-safari/",
    image: "/images/opt/evening-desert-safari.webp",
    imageAlt: "Evening desert safari in Dubai Lahbab red dunes",
    priceFromAED: 99,
  },
  {
    id: "buggy-ride",
    category: "Self-Drive",
    title: "Can-Am & Dune Buggy",
    description:
      "Take the wheel of a 2- or 4-seater desert buggy across high red dunes with marshal escort and safety gear.",
    href: "/buggy-ride/",
    image: "/images/opt/dune-buggy-dubai.webp",
    imageAlt: "Can-Am Maverick dune buggy riding Dubai red sand dunes",
    priceFromAED: 490,
  },
  {
    id: "quad-bike",
    category: "Self-Ride",
    title: "Quad Bike & Raptor 700CC",
    description:
      "Guided open-desert 350CC automatic quads and manual Yamaha Raptor 700CC trails beyond fenced tracks.",
    href: "/quad-bike-ride/",
    image: "/images/opt/quad-bike-tour.webp",
    imageAlt: "Quad bike rider crossing open Dubai desert dunes",
    priceFromAED: 140,
  },
  {
    id: "hummer-safari",
    category: "Iconic 4x4",
    title: "Hummer H2 Desert Safari",
    description:
      "Explore Dubai's red dunes in an iconic Hummer H2 with sunset photo stops and evening camp hospitality.",
    href: "/hummer-desert-safari/",
    image: "/images/opt/hummer-desert-safari.webp",
    imageAlt: "Hummer H2 4x4 crossing Dubai desert sand dunes",
    priceFromAED: 799,
  },
  {
    id: "marina-cruise",
    category: "Dhow Cruise",
    title: "Dubai Marina Dhow Cruise",
    description:
      "Two-hour evening waterfront cruise past illuminated Marina towers, JBR, and Ain Dubai with buffet dining.",
    href: "/marina-cruise-dinner/",
    image: "/images/opt/dhow-cruise-marina.webp",
    imageAlt: "Dubai Marina dhow cruise dinner along illuminated skyline",
    priceFromAED: 119,
  },
  {
    id: "dubai-city-tour",
    category: "UAE Sightseeing",
    title: "Dubai & Abu Dhabi City Tours",
    description:
      "Guided cultural and skyline sightseeing across Old Dubai, Downtown, Sheikh Zayed Grand Mosque, and Hatta.",
    href: "/dubai-city-tour/",
    image: "/images/opt/dubai-city-tour.webp",
    imageAlt: "Dubai skyline and cultural landmarks city tour",
    priceFromAED: 99,
  },
];

export const HOME_FAQS = [
  {
    question: "How quickly do I receive a proposal after messaging on WhatsApp?",
    answer:
      "Our Dubai team is available 24/7 on Call and WhatsApp. Share your preferred date, experience, and guest count and we will confirm availability and prepare a clear written quotation promptly.",
  },
  {
    question: "Are the desert dinners completely private?",
    answer:
      "Privacy depends on the venue and setup you choose — ranging from a secluded table for two set away from other guests to an exclusive VIP desert camp. We confirm the exact privacy level in writing before booking.",
  },
  {
    question: "Is hotel pickup in Dubai included?",
    answer:
      "Pickup options vary by tour and location across Dubai (Downtown, Marina, Palm Jumeirah, Deira, JBR) as well as Sharjah or Abu Dhabi on request. Your written quote clearly states whether pickup is included or optional.",
  },
  {
    question: "How is pricing calculated — per person or per vehicle?",
    answer:
      "Shared safaris, city tours, and cruises are typically quoted per person, while private 4x4 safaris, dune buggies, and bespoke desert dinners may be quoted per vehicle or per setup. The exact price basis is always stated upfront before payment.",
  },
  {
    question: "Can we customise menus, cakes, florals, or proposal surprises?",
    answer:
      "Yes. Share dietary requirements, vegetarian/halal notes, or special celebration requests when enquiring. Available styling, cakes, florals, or photography are clearly itemised in your proposal.",
  },
  {
    question: "What is the best time of year for a Dubai desert dinner or safari?",
    answer:
      "October through April offers the most pleasant outdoor evening temperatures in Dubai. Experiences also operate from May to September with sunset and evening timings confirmed in your proposal.",
  },
];

export const HOME_FINAL_CTA = {
  eyebrow: "Ready When You Are",
  title: "Let Us Plan Your Evening in the Dubai Desert",
  lead: "Message our Dubai planners on WhatsApp, call us directly, or send a quick online brief. No payment required until you approve your written proposal.",
  image: "/images/opt/hero-vip-camp.webp",
  imageAlt: "Lantern-lit luxury desert camp in Dubai ready for evening guests",
  whatsappMessage:
    "Hello Private Desert Safari, I would like to plan a private desert experience in Dubai.",
};
