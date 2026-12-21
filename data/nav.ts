export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
  priceFromAED?: number;
  image: string;
  imageAlt: string;
}

export interface MegaMenuPillar {
  id: string;
  label: string;
  tagline: string;
  hubHref: string;
  hubLabel: string;
  featured: {
    eyebrow: string;
    title: string;
    description: string;
    href: string;
    image: string;
    imageAlt: string;
  };
  groups: {
    heading: string;
    items: NavLinkItem[];
  }[];
}

/**
 * Single typed navigation source powering BOTH desktop MegaMenu and the
 * mobile two-level drawer (2-column thumbnail card grid).
 */
export const MEGA_MENU_PILLARS: MegaMenuPillar[] = [
  {
    id: "dining",
    label: "Desert Dining",
    tagline: "Private dinners, romantic tables & VIP camps",
    hubHref: "/luxury-desert-dining-dubai/",
    hubLabel: "Explore all desert dining",
    featured: {
      eyebrow: "Signature Experience",
      title: "Private Desert Dinner",
      description:
        "A secluded table styled among Dubai's dunes, shaped around your menu, pacing, and occasion.",
      href: "/private-desert-dinner-dubai/",
      image: "/images/opt/hero-private-dinner.webp",
      imageAlt: "Private desert dinner table styled beneath the Dubai evening sky",
    },
    groups: [
      {
        heading: "Private & Romantic",
        items: [
          {
            label: "Private Desert Dinner",
            href: "/private-desert-dinner-dubai/",
            description: "Secluded table in Dubai's dunes",
            image: "/images/opt/hero-private-dinner.webp",
            imageAlt: "Private desert dinner setup in Dubai",
          },
          {
            label: "Romantic Dinner for Two",
            href: "/romantic-desert-dinner-dubai/",
            description: "Candlelit evening for couples",
            image: "/images/opt/hero-romantic-dinner.webp",
            imageAlt: "Romantic candlelit desert dinner for two in Dubai",
          },
          {
            label: "Desert Proposal Dinner",
            href: "/desert-proposal-dinner-dubai/",
            description: "Discreet bespoke proposal setup",
            image: "/images/opt/desert-proposal-setup.webp",
            imageAlt: "Lantern-lit desert proposal dinner setup in Dubai",
          },
        ],
      },
      {
        heading: "Camps & Culinary",
        items: [
          {
            label: "VIP Desert Camp Dining",
            href: "/vip-desert-camp-dining-dubai/",
            description: "Private camp hospitality in UAE",
            image: "/images/opt/hero-vip-camp.webp",
            imageAlt: "VIP desert camp lounge and evening dining in Dubai",
          },
          {
            label: "Desert BBQ Dinner",
            href: "/desert-bbq-dinner-dubai/",
            description: "Open-air grill for families & groups",
            image: "/images/opt/desert-bbq-dinner.webp",
            imageAlt: "Freshly grilled open-air desert BBQ dinner feast in Dubai",
          },
          {
            label: "Stargazing Desert Dinner",
            href: "/stargazing-desert-dinner-dubai/",
            description: "Quiet dining beneath the night sky",
            image: "/images/opt/stargazing-desert-dinner.webp",
            imageAlt: "Star-filled desert night sky above Dubai",
          },
        ],
      },
    ],
  },
  {
    id: "events",
    label: "Celebrations & Events",
    tagline: "Weddings, birthdays, corporate & gala dinners",
    hubHref: "/desert-events-dubai/",
    hubLabel: "Explore all events & celebrations",
    featured: {
      eyebrow: "Bespoke Production",
      title: "Private & Corporate Events",
      description:
        "From intimate milestone dinners to full desert gala productions, tailored to your brief.",
      href: "/desert-events-dubai/",
      image: "/images/opt/hero-vip-camp.webp",
      imageAlt: "Curated luxury desert event and hospitality lounge in Dubai",
    },
    groups: [
      {
        heading: "Private Occasions",
        items: [
          {
            label: "Birthdays & Anniversaries",
            href: "/birthday-anniversary-desert-dinner-dubai/",
            description: "Milestone dinners in the dunes",
            image: "/images/opt/birthday-anniversary-desert.webp",
            imageAlt: "Candlelit outdoor celebration table styled with flowers in Dubai",
          },
          {
            label: "Desert Weddings",
            href: "/desert-weddings-dubai/",
            description: "Ceremonies & receptions under the stars",
            image: "/images/opt/desert-wedding-dubai.webp",
            imageAlt: "Luxury outdoor desert wedding reception in Dubai",
          },
        ],
      },
      {
        heading: "Corporate & Galas",
        items: [
          {
            label: "Corporate Desert Events",
            href: "/corporate-desert-events-dubai/",
            description: "Executive dinners & team retreats",
            image: "/images/opt/corporate-desert-events.webp",
            imageAlt: "Upscale corporate hospitality deck in the Dubai desert reserve",
          },
          {
            label: "Gala Dinners",
            href: "/gala-dinner-dubai/",
            description: "Large-scale desert hospitality & staging",
            image: "/images/opt/gala-dinner-desert.webp",
            imageAlt: "Candlelit luxury gala dinner table setting in Dubai",
          },
        ],
      },
    ],
  },
  {
    id: "adventures",
    label: "Adventures & Tours",
    tagline: "Safaris, buggies, quads, city tours & cruises",
    hubHref: "/desert-adventures-dubai/",
    hubLabel: "Explore all desert adventures",
    featured: {
      eyebrow: "Open Dunes",
      title: "Evening & Red Dunes Safari",
      description:
        "Golden-hour 4x4 dune drives across Lahbab, self-drive buggies, and curated UAE day escapes.",
      href: "/evening-desert-safari/",
      image: "/images/opt/evening-desert-safari.webp",
      imageAlt: "Golden-hour desert safari across Dubai's Lahbab red dunes",
    },
    groups: [
      {
        heading: "Desert Adventures",
        items: [
          {
            label: "Evening Desert Safari",
            href: "/evening-desert-safari/",
            priceFromAED: 99,
            image: "/images/opt/evening-desert-safari.webp",
            imageAlt: "Evening desert safari in Lahbab red dunes Dubai",
          },
          {
            label: "Morning & Sunrise Safari",
            href: "/morning-desert-safari/",
            priceFromAED: 139,
            image: "/images/opt/morning-desert-safari.webp",
            imageAlt: "Morning desert safari across sunlit Dubai dunes",
          },
          {
            label: "Overnight Desert Safari",
            href: "/overnight-desert-safari/",
            priceFromAED: 299,
            image: "/images/opt/overnight-desert-safari.webp",
            imageAlt: "Overnight desert safari camp under Dubai stars",
          },
          {
            label: "Hummer H2 Desert Safari",
            href: "/hummer-desert-safari/",
            priceFromAED: 799,
            image: "/images/opt/hummer-desert-safari.webp",
            imageAlt: "Hummer H2 4x4 desert safari in Dubai",
          },
          {
            label: "Can-Am & Dune Buggy",
            href: "/buggy-ride/",
            priceFromAED: 490,
            image: "/images/opt/dune-buggy-dubai.webp",
            imageAlt: "Can-Am dune buggy driving across Dubai red dunes",
          },
          {
            label: "Quad Bike & Raptor 700CC",
            href: "/quad-bike-ride/",
            priceFromAED: 140,
            image: "/images/opt/quad-bike-tour.webp",
            imageAlt: "Quad bike tour across open Dubai desert dunes",
          },
        ],
      },
      {
        heading: "City Tours, Cruises & Parks",
        items: [
          {
            label: "Dubai City Tour",
            href: "/dubai-city-tour/",
            priceFromAED: 99,
            image: "/images/opt/dubai-city-tour.webp",
            imageAlt: "Dubai skyline and landmarks guided city tour",
          },
          {
            label: "Abu Dhabi City Tour",
            href: "/abu-dhabi-city-tour/",
            priceFromAED: 119,
            image: "/images/opt/abu-dhabi-city-tour.webp",
            imageAlt: "Sheikh Zayed Grand Mosque on Abu Dhabi city tour",
          },
          {
            label: "Hatta Mountain & Dam",
            href: "/hatta-dam-tour/",
            priceFromAED: 599,
            image: "/images/opt/hatta-tour.webp",
            imageAlt: "Hatta Dam turquoise waters and Hajar Mountains UAE",
          },
          {
            label: "Fujairah East Coast",
            href: "/fujairah-east-coast-tour/",
            priceFromAED: 630,
            image: "/images/opt/fujairah-city-tour.webp",
            imageAlt: "Fujairah East Coast shoreline and mountains UAE",
          },
          {
            label: "Dubai Marina Dhow Cruise",
            href: "/marina-cruise-dinner/",
            priceFromAED: 119,
            image: "/images/opt/dhow-cruise-marina.webp",
            imageAlt: "Dubai Marina dhow cruise dinner at night",
          },
          {
            label: "UAE Attractions & Tickets",
            href: "/tickets/",
            priceFromAED: 65,
            image: "/images/opt/louvre-museum.webp",
            imageAlt: "Louvre Museum Abu Dhabi and Yas Island attractions",
          },
        ],
      },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Desert Dining & Events",
    links: [
      { label: "Luxury Desert Dining", href: "/luxury-desert-dining-dubai/" },
      { label: "Private Desert Dinner", href: "/private-desert-dinner-dubai/" },
      { label: "Romantic Dinner for Two", href: "/romantic-desert-dinner-dubai/" },
      { label: "Proposal Experiences", href: "/desert-proposal-dinner-dubai/" },
      { label: "VIP Desert Camp", href: "/vip-desert-camp-dining-dubai/" },
      {
        label: "Birthdays & Anniversaries",
        href: "/birthday-anniversary-desert-dinner-dubai/",
      },
      { label: "Desert Weddings", href: "/desert-weddings-dubai/" },
      { label: "Corporate Events", href: "/corporate-desert-events-dubai/" },
      { label: "Gala Dinners", href: "/gala-dinner-dubai/" },
    ],
  },
  {
    heading: "Adventures & UAE Tours",
    links: [
      { label: "Desert Adventures Hub", href: "/desert-adventures-dubai/" },
      { label: "Evening Desert Safari", href: "/evening-desert-safari/" },
      { label: "Morning Desert Safari", href: "/morning-desert-safari/" },
      { label: "Overnight Desert Safari", href: "/overnight-desert-safari/" },
      { label: "Hummer H2 Desert Safari", href: "/hummer-desert-safari/" },
      { label: "Dune Buggy Experiences", href: "/buggy-ride/" },
      { label: "Quad Bike Tours", href: "/quad-bike-ride/" },
      { label: "UAE Tours & Cruises Hub", href: "/uae-tours-cruises/" },
      { label: "Dubai City Tour", href: "/dubai-city-tour/" },
      { label: "Abu Dhabi City Tour", href: "/abu-dhabi-city-tour/" },
      { label: "Dubai Marina Cruise", href: "/marina-cruise-dinner/" },
      { label: "Attractions & Tickets", href: "/tickets/" },
    ],
  },
  {
    heading: "Company & Planning",
    links: [
      { label: "About Us", href: "/about/" },
      { label: "Travel Journal", href: "/blog/" },
      { label: "Book Online", href: "/book-now/" },
      { label: "Contact & Office", href: "/contact/" },
    ],
  },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-and-conditions/" },
  { label: "Cancellation & Refund", href: "/cancellation-refund-policy/" },
] as const;
