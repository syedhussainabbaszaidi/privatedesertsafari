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
  featured?: boolean;
}

export const HOME_HERO_SLIDES: HeroSlide[] = [
  {
    id: "private-dinner",
    label: "Private Desert Dinner",
    eyebrow: "Signature Desert Dining · Dubai",
    title: "Private Desert Dinner",
    description:
      "An intimate table set apart in the stillness of the Dubai dunes — styled around your occasion, menu preferences, and evening pace.",
    ctaLabel: "Explore Private Dining",
    ctaHref: "/private-desert-dinner-dubai/",
    whatsappText:
      "Hello Private Desert Safari, I would like to enquire about a Private Desert Dinner in Dubai.",
    image: "/images/opt/hero-private-dinner.webp",
    imageAlt:
      "Private Desert Dinner in Dubai, styled with lanterns and rugs for an exclusive evening in the dunes",
  },
  {
    id: "romantic-dinner",
    label: "Romantic Dinner",
    eyebrow: "An Evening for Two · Dubai",
    title: "Romantic Desert Dinner",
    description:
      "Soft candlelight, a secluded table for two, and an uninterrupted desert horizon — crafted for anniversaries, proposals, and quiet celebrations.",
    ctaLabel: "Explore Romantic Dinner",
    ctaHref: "/romantic-desert-dinner-dubai/",
    whatsappText:
      "Hello Private Desert Safari, I would like to plan a Romantic Desert Dinner for two in Dubai.",
    image: "/images/opt/hero-romantic-dinner.webp",
    imageAlt:
      "Romantic Desert Dinner for two beneath the Dubai desert night sky",
  },
  {
    id: "vip-camp",
    label: "VIP Desert Camp",
    eyebrow: "Exclusive Camp Hospitality · UAE",
    title: "VIP Desert Camp",
    description:
      "Dedicated camp surroundings, elevated dining, and considered private service for families, executive groups, and milestone gatherings.",
    ctaLabel: "Explore VIP Camp",
    ctaHref: "/vip-desert-camp-dining-dubai/",
    whatsappText:
      "Hello Private Desert Safari, I would like to enquire about a VIP Desert Camp experience in Dubai.",
    image: "/images/opt/hero-vip-camp.webp",
    imageAlt:
      "VIP Desert Camp with private seating and evening hospitality in Dubai",
  },
];

export const HOME_TRUST_STRIP = [
  { label: "Tailored Written Quotations", detail: "Clear inclusions before payment" },
  { label: "Private & Group Settings", detail: "Couples, families & corporate" },
  { label: "Direct Dubai Planning Team", detail: "24/7 Call & WhatsApp support" },
  { label: "Transparent Pricing", detail: "Price basis confirmed upfront" },
] as const;

export const HOME_SIGNATURE_EXPERIENCES: HomeExperienceCard[] = [
  {
    id: "private-dining",
    category: "Signature Dining",
    title: "Private Desert Dining",
    description:
      "A secluded desert setting, tailored menu, and unhurried evening hospitality.",
    href: "/private-desert-dinner-dubai/",
    image: "/images/opt/vip-desert-safari.webp",
    imageAlt: "Private desert camp and luxury evening dining setting in Dubai",
    featured: true,
  },
  {
    id: "romantic-dinner",
    category: "For Two",
    title: "Romantic Desert Dinner",
    description:
      "An intimate lantern-lit atmosphere for anniversaries and meaningful evenings together.",
    href: "/romantic-desert-dinner-dubai/",
    image: "/images/opt/overnight-desert-safari.webp",
    imageAlt: "Quiet desert evening styled beneath a star-filled Dubai sky",
  },
  {
    id: "proposals",
    category: "Proposals",
    title: "Desert Proposal Experiences",
    description:
      "A serene backdrop and discreet coordination for a moment you will always remember.",
    href: "/desert-proposal-dinner-dubai/",
    image: "/images/opt/private-desert-safari.webp",
    imageAlt: "Secluded Dubai desert dunes prepared for a private proposal",
  },
  {
    id: "corporate-events",
    category: "Corporate & Teams",
    title: "Private & Corporate Events",
    description:
      "Executive dinners, team gatherings, and bespoke desert hospitality built to your brief.",
    href: "/corporate-desert-events-dubai/",
    image: "/images/opt/about-event-setup.webp",
    imageAlt: "Curated desert event and private hospitality setup in Dubai",
  },
  {
    id: "weddings-celebrations",
    category: "Celebrations",
    title: "Desert Weddings & Milestones",
    description:
      "Intimate desert ceremonies, birthdays, and family occasions brought together with care.",
    href: "/desert-weddings-dubai/",
    image: "/images/opt/about-celebration.webp",
    imageAlt: "Desert hospitality and evening celebration arrangement in Dubai",
  },
  {
    id: "desert-adventures",
    category: "Desert Adventures",
    title: "Curated Desert Safaris",
    description:
      "Explore Lahbab's red dunes by 4x4, buggy, or quad bike at golden hour.",
    href: "/evening-desert-safari/",
    image: "/images/opt/evening-desert-safari.webp",
    imageAlt: "Dubai desert safari crossing golden dunes at sunset",
    priceFromAED: 99,
    priceBasis: "Quote confirms per person or per vehicle",
  },
];

export const HOME_DINING_INTRO = {
  eyebrow: "Private Dining · Dubai",
  title: "A Table in the Heart of the Desert",
  lead: "Step away from the city skyline into the quiet of the dunes. Every element — from the table setting and lighting to menu pacing and transfers — is arranged around your evening.",
  caption: "The desert, set aside for your evening",
  image: "/images/opt/vip-desert-safari.webp",
  imageAlt: "Private desert dining lounge surrounded by open Dubai dunes",
  highlights: [
    "Secluded private dining settings away from crowded tourist camps",
    "Curated desert locations selected for golden-hour light and privacy",
    "Personalised table styling, menus, and optional live hospitality touches",
    "Clear written proposal detailing every inclusion before confirmation",
  ],
  ctaLabel: "Discover Private Dining",
  ctaHref: "/luxury-desert-dining-dubai/",
};

export const HOME_ROMANTIC_MOMENTS = {
  eyebrow: "For the Moments That Matter",
  title: "Made for Quiet, Unforgettable Evenings",
  lead: "Some occasions ask for more than a restaurant reservation. Create an unhurried desert setting for a proposal, anniversary, or an evening reserved just for two.",
  occasions: [
    { label: "Romantic dinners for two", href: "/romantic-desert-dinner-dubai/" },
    { label: "Marriage proposals", href: "/desert-proposal-dinner-dubai/" },
    {
      label: "Anniversaries & milestones",
      href: "/birthday-anniversary-desert-dinner-dubai/",
    },
    { label: "Private couple experiences", href: "/private-desert-dinner-dubai/" },
  ],
  primaryImage: {
    src: "/images/opt/overnight-desert-safari.webp",
    alt: "Quiet Dubai desert evening beneath the night sky",
  },
  secondaryImage: {
    src: "/images/opt/private-desert-safari.webp",
    alt: "Secluded desert dunes at dusk for a private couple experience",
  },
  ctaLabel: "Create a Romantic Experience",
  ctaHref: "/romantic-desert-dinner-dubai/",
};

export const HOME_EVENTS = {
  eyebrow: "Events & Celebrations",
  title: "Gatherings Beyond Ordinary Venues",
  lead: "Host clients, colleagues, or loved ones in a setting that feels genuinely different — from intimate milestone dinners to full desert gala productions.",
  cards: [
    {
      category: "Business",
      title: "Corporate Gatherings",
      description:
        "Executive dinners, incentive evenings, and leadership retreats tailored to your schedule and brand standards.",
      href: "/corporate-desert-events-dubai/",
      image: "/images/opt/about-event-setup.webp",
      imageAlt: "Corporate desert event setup and private hospitality lounge",
    },
    {
      category: "Evenings",
      title: "Gala Dinners",
      description:
        "Large-scale open-air dining with considered lighting, staging, and seamless guest logistics.",
      href: "/gala-dinner-dubai/",
      image: "/images/opt/about-celebration.webp",
      imageAlt: "Evening desert gala dinner atmosphere in Dubai",
    },
    {
      category: "Milestones",
      title: "Weddings & Private Celebrations",
      description:
        "Intimate ceremonies, milestone birthdays, and family celebrations shaped around your vision.",
      href: "/desert-weddings-dubai/",
      image: "/images/opt/vip-desert-safari.webp",
      imageAlt: "Private desert venue prepared for a wedding or celebration",
    },
  ],
  ctaLabel: "Plan Your Event",
  ctaHref: "/corporate-desert-events-dubai/",
};

export const HOME_DIFFERENCE = {
  eyebrow: "The Private Desert Difference",
  title: "Thoughtfully Planned, Effortlessly Experienced",
  lead: "We bring venue selection, dining, styling, and transfers into one clear plan — so you can focus entirely on the occasion and the people sharing it with you.",
  pillars: [
    {
      title: "Private & Personalised",
      description:
        "Every setup is shaped around your occasion, preferred level of privacy, and guest count.",
    },
    {
      title: "Curated Desert Settings",
      description:
        "Carefully chosen dune locations and private camp environments suited to your evening.",
    },
    {
      title: "Considered Details",
      description:
        "Dining, lighting, floral or table styling, and practical logistics coordinated together.",
    },
    {
      title: "Dedicated Planning",
      description:
        "A direct conversation with our Dubai team and a clear written proposal before you confirm.",
    },
  ],
};

export const HOME_GALLERY = {
  eyebrow: "A Glimpse of the Setting",
  title: "Desert Light, From Golden Hour to Nightfall",
  lead: "Explore the textures and atmosphere of an evening in the Dubai dunes.",
  items: [
    {
      src: "/images/opt/vip-desert-safari.webp",
      alt: "Luxury private desert camp prepared at sunset in Dubai",
      caption: "Private hospitality",
      span: "wide" as const,
    },
    {
      src: "/images/opt/evening-desert-safari.webp",
      alt: "Golden Dubai desert dunes illuminated at sunset",
      caption: "Golden hour",
      span: "tall" as const,
    },
    {
      src: "/images/opt/overnight-desert-safari.webp",
      alt: "Desert camp glowing beneath the night sky",
      caption: "Under the stars",
      span: "standard" as const,
    },
    {
      src: "/images/opt/about-event-setup.webp",
      alt: "Curated private desert event setting in Dubai",
      caption: "Special occasions",
      span: "standard" as const,
    },
    {
      src: "/images/opt/private-desert-safari.webp",
      alt: "Secluded desert experience arranged for private guests",
      caption: "Made personal",
      span: "standard" as const,
    },
  ],
};

export const HOME_PROCESS = {
  eyebrow: "How It Works",
  title: "From First Conversation to Desert Evening",
  lead: "A calm, transparent planning process. Your written proposal confirms every inclusion, transfer arrangement, and price basis before you commit.",
  steps: [
    {
      step: "Step One",
      title: "Choose your experience",
      description:
        "Tell us what you are celebrating and the atmosphere you have in mind — intimate dinner, proposal, camp, or adventure.",
    },
    {
      step: "Step Two",
      title: "Share your preferences",
      description:
        "Let us know your preferred date, guest count, Dubai location, and any menu or styling requests.",
    },
    {
      step: "Step Three",
      title: "Receive your written proposal",
      description:
        "Review clear inclusions, price basis, transfer options, and any bespoke add-ons before payment.",
    },
    {
      step: "Step Four",
      title: "Enjoy your occasion",
      description:
        "Once confirmed, our local team handles the setup and timing so your evening unfolds smoothly.",
    },
  ],
  ctaLabel: "Start Planning",
  ctaHref: "/book-now/",
};

export const HOME_ADVENTURES = {
  eyebrow: "Open Dunes · Adventure",
  title: "Trade the Ordinary for the Open Dunes",
  lead: "Beyond private dining, explore the exhilaration of Dubai's red dunes — from guided 4x4 safaris to self-drive Can-Am buggies and quad bike rides.",
  heroCard: {
    eyebrow: "Self-Drive Flagship",
    title: "Can-Am & Dune Buggy Experiences",
    description:
      "Take the wheel across Lahbab's towering red dunes with marshal guidance and safety gear supplied.",
    href: "/buggy-ride/",
    image: "/images/opt/dune-buggy-dubai.webp",
    imageAlt: "Dune buggy crossing Dubai's red desert dunes",
    priceFromAED: 750,
  },
  cards: [
    {
      category: "Self-Ride",
      title: "Quad Bike Tours",
      description: "Open-desert 350CC and Yamaha Raptor 700CC rides.",
      href: "/quad-bike-ride/",
      image: "/images/opt/quad-bike-tour.webp",
      imageAlt: "Quad bike ride across open Dubai desert dunes",
      priceFromAED: 140,
    },
    {
      category: "Guided 4x4",
      title: "Evening & Red Dunes Safari",
      description: "Golden-hour dune drive, camel ride, and desert camp dinner.",
      href: "/evening-desert-safari/",
      image: "/images/opt/premium-red-dunes-safari.webp",
      imageAlt: "4x4 desert safari climbing Dubai's red dunes at sunset",
      priceFromAED: 99,
    },
    {
      category: "Waterfront & City",
      title: "Marina Cruise & UAE Tours",
      description: "Dubai Marina dhow dinners, Abu Dhabi, Hatta, and theme parks.",
      href: "/marina-cruise-dinner/",
      image: "/images/opt/dhow-cruise-marina.webp",
      imageAlt: "Dubai Marina dhow cruise dinner along the illuminated skyline",
      priceFromAED: 119,
    },
  ],
  ctaLabel: "Explore Desert Safaris",
  ctaHref: "/evening-desert-safari/",
};

export const HOME_FAQS = [
  {
    question: "Can the dinner or desert event be customised?",
    answer:
      "Yes. Share your occasion, guest count, and preferences with our team. Available styling, menu options, entertainment, and add-ons are confirmed in your tailored written proposal.",
  },
  {
    question: "Are the experiences fully private?",
    answer:
      "Privacy depends on the selected venue and setup. Let us know how private you would like the occasion to be — from a secluded table for two to an exclusive camp — and we will confirm the exact options before booking.",
  },
  {
    question: "How is the final price calculated?",
    answer:
      "Quotes vary with guest count, location, menu, décor, entertainment, transfers, and event production. Your written quotation confirms the full price basis (per person or per vehicle) and every inclusion before payment.",
  },
  {
    question: "Can you arrange corporate events and larger groups?",
    answer:
      "Yes. Send your event brief, preferred date, and estimated attendance. Our Dubai team will review your requirements and advise on suitable desert venues, dining formats, and production options.",
  },
  {
    question: "Is hotel pickup included?",
    answer:
      "Pickup arrangements depend on the selected experience and your Dubai or UAE location. Your written proposal will clearly state whether private or shared transfers are included or available as an optional addition.",
  },
];

export const HOME_FINAL_CTA = {
  eyebrow: "Begin Planning",
  title: "An Evening Worth Remembering Starts Here",
  lead: "Tell us what you are celebrating, your preferred date, and approximate guest count. Our Dubai team will prepare a clear, tailored proposal.",
  primaryLabel: "Request a Proposal",
  primaryHref: "/book-now/",
  whatsappLabel: "Chat on WhatsApp",
  whatsappMessage:
    "Hello Private Desert Safari, I would like to plan a private desert experience in Dubai.",
};
