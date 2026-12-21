export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
  priceFromAED?: number;
}

export interface MegaMenuPillar {
  id: string;
  label: string;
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
 * Simplified 3-pillar navigation (eliminates overlap between main nav and
 * the old "Explore Experiences" mega menu).
 */
export const MEGA_MENU_PILLARS: MegaMenuPillar[] = [
  {
    id: "dining",
    label: "Desert Dining",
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
            description: "Exclusive table set apart in the open dunes",
          },
          {
            label: "Romantic Dinner for Two",
            href: "/romantic-desert-dinner-dubai/",
            description: "Candlelit evenings for couples & anniversaries",
          },
          {
            label: "Desert Proposal Dinner",
            href: "/desert-proposal-dinner-dubai/",
            description: "Bespoke settings for an unforgettable question",
          },
        ],
      },
      {
        heading: "Camps & Culinary",
        items: [
          {
            label: "VIP Desert Camp Dining",
            href: "/vip-desert-camp-dining-dubai/",
            description: "Dedicated camp hospitality for private groups",
          },
          {
            label: "Desert BBQ Dinner",
            href: "/desert-bbq-dinner-dubai/",
            description: "Freshly grilled dining in the open desert air",
          },
          {
            label: "Stargazing Desert Dinner",
            href: "/stargazing-desert-dinner-dubai/",
            description: "A slower evening beneath Dubai's night sky",
          },
        ],
      },
    ],
  },
  {
    id: "events",
    label: "Celebrations & Events",
    hubHref: "/desert-events-dubai/",
    hubLabel: "Explore all events & celebrations",
    featured: {
      eyebrow: "Bespoke Production",
      title: "Private & Corporate Events",
      description:
        "From intimate milestone dinners to full desert gala productions, tailored to your brief.",
      href: "/corporate-desert-events-dubai/",
      image: "/images/opt/about-event-setup.webp",
      imageAlt: "Curated luxury desert event and hospitality arrangement in Dubai",
    },
    groups: [
      {
        heading: "Private Occasions",
        items: [
          {
            label: "Birthdays & Anniversaries",
            href: "/birthday-anniversary-desert-dinner-dubai/",
            description: "Thoughtful milestone dinners in the dunes",
          },
          {
            label: "Desert Weddings",
            href: "/desert-weddings-dubai/",
            description: "Intimate ceremonies & receptions under the stars",
          },
        ],
      },
      {
        heading: "Corporate & Galas",
        items: [
          {
            label: "Corporate Desert Events",
            href: "/corporate-desert-events-dubai/",
            description: "Executive dinners, retreats & team gatherings",
          },
          {
            label: "Gala Dinners",
            href: "/gala-dinner-dubai/",
            description: "Large-scale desert hospitality & staging",
          },
        ],
      },
    ],
  },
  {
    id: "adventures",
    label: "Adventures & Tours",
    hubHref: "/desert-adventures-dubai/",
    hubLabel: "Explore all desert adventures",
    featured: {
      eyebrow: "Open Dunes",
      title: "Evening & Red Dunes Safari",
      description:
        "Golden-hour 4x4 dune drives, self-drive buggies, and curated UAE day escapes.",
      href: "/evening-desert-safari/",
      image: "/images/opt/evening-desert-safari.webp",
      imageAlt: "Golden-hour desert safari across Dubai's red dunes",
    },
    groups: [
      {
        heading: "Desert Adventures",
        items: [
          {
            label: "Evening Desert Safari",
            href: "/evening-desert-safari/",
            priceFromAED: 99,
          },
          {
            label: "Morning & Sunrise Safari",
            href: "/morning-desert-safari/",
            priceFromAED: 139,
          },
          {
            label: "Overnight Desert Safari",
            href: "/overnight-desert-safari/",
            priceFromAED: 299,
          },
          {
            label: "Hummer H2 Desert Safari",
            href: "/hummer-desert-safari/",
            priceFromAED: 799,
          },
          {
            label: "Can-Am & Dune Buggy",
            href: "/buggy-ride/",
            priceFromAED: 750,
          },
          {
            label: "Quad Bike & Raptor 700CC",
            href: "/quad-bike-ride/",
            priceFromAED: 140,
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
          },
          {
            label: "Abu Dhabi City Tour",
            href: "/abu-dhabi-city-tour/",
            priceFromAED: 119,
          },
          {
            label: "Hatta Mountain & Dam",
            href: "/hatta-dam-tour/",
            priceFromAED: 599,
          },
          {
            label: "Fujairah East Coast",
            href: "/fujairah-east-coast-tour/",
            priceFromAED: 630,
          },
          {
            label: "Dubai Marina Dhow Cruise",
            href: "/marina-cruise-dinner/",
            priceFromAED: 119,
          },
          {
            label: "UAE Attractions & Tickets",
            href: "/tickets/",
            priceFromAED: 65,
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
      { label: "Evening Desert Safari", href: "/evening-desert-safari/" },
      { label: "Morning Desert Safari", href: "/morning-desert-safari/" },
      { label: "Overnight Desert Safari", href: "/overnight-desert-safari/" },
      { label: "Hummer H2 Desert Safari", href: "/hummer-desert-safari/" },
      { label: "Dune Buggy Experiences", href: "/buggy-ride/" },
      { label: "Quad Bike Tours", href: "/quad-bike-ride/" },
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
