import type { ExperienceData } from "./types";

const ADVENTURES_HUB_HREF = "/desert-adventures-dubai/";
const ADVENTURES_CATEGORY_LABEL = "Desert Adventures";

const OFFROAD_SAFETY_NOTICE =
  "Driver minimum age, valid driving-licence requirements, passenger age/height limits, and vehicle eligibility vary by activity and operator. Please inform our team about pregnancy, back or neck problems, heart conditions, or other relevant medical concerns before booking. Always wear supplied safety gear and follow marshal instructions.";

export const ADVENTURE_EXPERIENCES: Record<string, ExperienceData> = {
  "evening-desert-safari": {
    slug: "evening-desert-safari",
    category: "adventures",
    categoryLabel: ADVENTURES_CATEGORY_LABEL,
    categoryHref: ADVENTURES_HUB_HREF,
    metaTitle: "Evening Desert Safari Dubai | Lahbab Red Dunes, VIP & Private Options",
    metaDescription:
      "Book an Evening Desert Safari in Dubai from AED 99. Compare standard, VIP, Red Dunes, Family, Private 4x4, Camel, and Quad Combo options.",
    eyebrow: "Signature Safari · Lahbab Red Dunes",
    h1: "Evening Desert Safari Dubai",
    lead: "Experience golden-hour 4x4 dune bashing across Dubai's red dunes, sunset photography, camel riding, sandboarding, and open-air desert camp dining — from shared classics to private 4x4 family safaris.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to book an Evening Desert Safari in Dubai.",
    hero: {
      src: "/images/opt/evening-desert-safari.webp",
      alt: "4x4 vehicle crossing Dubai's Lahbab red dunes at sunset",
    },
    facts: {
      duration: "Approx. 6 hours (afternoon to evening)",
      pickup: "Tour-specific 4x4 pickup options",
      groupSize: "Shared, VIP, or Private 4x4",
      priceDisplay: "From AED 99",
      priceFromAED: 99,
      priceBasis: "Quote confirms per person or per vehicle",
    },
    overview: {
      eyebrow: "Golden Hour in the Dunes",
      title: "One Desert Evening, Tailored to Your Pace",
      paragraphs: [
        "Our Evening Desert Safari brings together the classic highlights of Dubai's desert — red-dune 4x4 driving at golden hour, sandboarding, short camel rides, and evening BBQ dining with live entertainment.",
        "Whether you prefer a lively shared experience, upgraded VIP table service, a gentler family-friendly route, or a dedicated private 4x4 vehicle, compare every option below and confirm your exact inclusions in writing.",
      ],
      pillars: [
        {
          title: "Lahbab Red Dunes",
          description:
            "Drive across sweeping red sand ridges timed for sunset photography and cooler late-afternoon desert light.",
        },
        {
          title: "Flexible Comfort Tiers",
          description:
            "Choose standard camp seating, VIP waiter-served lounge seating, or private 4x4 family vehicles.",
        },
        {
          title: "Desert Camp Dining",
          description:
            "Enjoy an open-air BBQ dinner with vegetarian and non-vegetarian options alongside traditional camp entertainment.",
        },
        {
          title: "Upfront Written Quotes",
          description:
            "Your quotation clearly confirms pickup timing, vehicle type, price basis, and any optional quad or buggy add-ons.",
        },
      ],
    },
    packages: [
      {
        id: "evening-standard",
        name: "Evening Desert Safari",
        priceAED: 99,
        priceBasis: "Indicative starting rate; written quote confirms basis",
        summary: "Our classic Lahbab red-dunes safari with sunset stop, camp activities, and BBQ dinner.",
        highlights: [
          "4x4 red-dune driving & sunset photo stop",
          "Sandboarding & short camel ride at camp",
          "Open-air BBQ dinner & live camp entertainment",
        ],
        badge: "Popular",
        image: "/images/opt/evening-desert-safari.webp",
        imageAlt: "4x4 Evening Desert Safari crossing Lahbab red dunes in Dubai at golden hour",
      },
      {
        id: "family",
        name: "Family Desert Safari Dubai",
        priceAED: 159,
        priceBasis: "Indicative starting rate; written quote confirms basis",
        summary: "Paced with families and younger travellers in mind, with calmer dune driving on request.",
        highlights: [
          "Family-paced desert drive & sunset stop",
          "Camel ride, henna & desert camp hospitality",
          "BBQ dinner with family-friendly seating",
        ],
        image: "/images/opt/dubai-dunes-sunset-hd.webp",
        imageAlt: "Golden sunset over Dubai desert dunes for a family-friendly desert safari",
      },
      {
        id: "vip",
        name: "VIP Desert Safari Experience",
        priceAED: 169,
        priceBasis: "Indicative starting rate; written quote confirms basis",
        summary: "Upgrade your evening safari with reserved VIP lounge seating and table-served dining.",
        highlights: [
          "Priority VIP camp seating & table service",
          "Red-dune 4x4 drive & sunset photography",
          "BBQ dinner, refreshments & live shows",
        ],
        badge: "VIP Seating",
        image: "/images/opt/vip-desert-safari.webp",
        imageAlt: "VIP Desert Safari camp with reserved lounge seating and evening hospitality in Dubai",
      },
      {
        id: "red-dunes-camel",
        name: "Red Dunes & Camel Safari",
        priceAED: 175,
        priceBasis: "Indicative starting rate; written quote confirms basis",
        summary: "Pairs red-dune exploration with extended traditional camel-riding time.",
        highlights: [
          "Scenic red-dune desert journey",
          "Extended camel riding experience",
          "Sunset stop & traditional desert dinner",
        ],
        image: "/images/opt/camel-desert-safari.webp",
        imageAlt: "Traditional camel trek across Dubai's red sand dunes at dusk",
      },
      {
        id: "dune-bashing",
        name: "Extreme Dune Bashing Adventure",
        priceAED: 179,
        priceBasis: "Indicative starting rate; written quote confirms basis",
        summary: "Focused on high-dune 4x4 thrills with experienced local desert drivers.",
        highlights: [
          "Extended high-dune 4x4 bashing session",
          "Sandboarding on steep red dunes",
          "Evening camp access & BBQ dinner",
        ],
        image: "/images/opt/hummer-desert-safari.webp",
        imageAlt: "High-dune 4x4 extreme dune bashing across steep Lahbab sand ridges in Dubai",
      },
      {
        id: "camel",
        name: "Camel Desert Safari Dubai",
        priceAED: 189,
        priceBasis: "Indicative starting rate; written quote confirms basis",
        summary: "A calmer heritage-focused desert journey centred on camel trekking and camp dining.",
        highlights: [
          "Unhurried camel desert trek at golden hour",
          "Ideal for guests skipping intense dune bashing",
          "Traditional refreshments & evening BBQ dinner",
        ],
        image: "/images/opt/camel-desert-safari.webp",
        imageAlt: "Heritage camel caravan riding across tranquil Dubai desert dunes at sunset",
      },
      {
        id: "red-dunes",
        name: "Premium Red Dunes Safari",
        priceAED: 219,
        priceBasis: "Indicative starting rate; written quote confirms basis",
        summary: "Elevated Lahbab red-dunes experience with upgraded hospitality and camp comfort.",
        highlights: [
          "Lahbab high red-dune 4x4 adventure",
          "Upgraded camp hospitality & dining",
          "Sunset photo stop & evening entertainment",
        ],
        image: "/images/opt/premium-red-dunes-safari.webp",
        imageAlt: "Premium Red Dunes Safari on towering Lahbab sand dunes in Dubai",
      },
      {
        id: "quad-combo",
        name: "Desert Safari & Quad Bike Combo",
        priceAED: 225,
        priceBasis: "Indicative starting rate; written quote confirms basis",
        summary: "Combines the full Evening Desert Safari with a guided self-ride quad bike session.",
        highlights: [
          "Self-ride quad bike session with safety gear",
          "4x4 dune bashing & sunset photo stop",
          "Full evening camp access & BBQ dinner",
        ],
        image: "/images/opt/quad-bike-tour.webp",
        imageAlt: "Self-ride quad bike combo with evening desert safari in Dubai",
      },
      {
        id: "private-family",
        name: "Private Desert Safari for Family",
        priceAED: 680,
        priceBasis: "Private 4x4 vehicle rate; confirmed in written quote",
        summary: "A dedicated private 4x4 vehicle solely for your family or group, paced entirely around you.",
        highlights: [
          "Exclusive private 4x4 vehicle & driver",
          "Custom dune-driving intensity for all ages",
          "Reserved camp dining & flexible departure",
        ],
        badge: "Private 4x4",
        image: "/images/opt/private-desert-safari.webp",
        imageAlt: "Private 4x4 vehicle reserved exclusively for a family desert safari in Dubai",
      },
    ],
    inclusions: [
      "4x4 desert drive across Dubai's red dunes (intensity tailored to selected package)",
      "Sunset photography stop & sandboarding",
      "Short camel ride and evening desert camp access",
      "Open-air BBQ buffet or VIP table-served dinner with soft refreshments",
      "Live evening entertainment (subject to UAE public holiday regulations)",
    ],
    exclusions: [
      "Hotel pickup and drop-off (availability and shared vs private transfer confirmed in your written quote)",
      "Quad biking, dune buggy rides, falcon photography, or premium beverages unless specified",
    ],
    itinerary: [
      {
        stage: "Afternoon",
        title: "Departure to the Dunes",
        description:
          "Meet your 4x4 driver at your confirmed pickup window and head toward Dubai's Lahbab red dunes.",
      },
      {
        stage: "Golden Hour",
        title: "Dune Drive & Sunset Stop",
        description:
          "Experience dune bashing, try sandboarding, and pause on the high ridges for sunset photographs.",
      },
      {
        stage: "Evening",
        title: "Desert Camp & BBQ Dinner",
        description:
          "Arrive at camp for camel rides, refreshments, freshly grilled BBQ dining, and live shows.",
      },
      {
        stage: "Night",
        title: "Return to Dubai",
        description:
          "Relax on the evening drive back to your hotel or drop-off point.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/evening-desert-safari.webp",
        alt: "Evening desert safari crossing golden dunes in Dubai",
        caption: "Golden-hour red dunes",
      },
      {
        src: "/images/opt/premium-red-dunes-safari.webp",
        alt: "Premium red dunes desert landscape in Lahbab",
        caption: "Lahbab desert ridges",
      },
      {
        src: "/images/opt/camel-desert-safari.webp",
        alt: "Camel desert safari in Dubai at dusk",
        caption: "Traditional desert hospitality",
      },
    ],
    faqs: [
      {
        question: "What is the difference between Standard, VIP, and Private 4x4 safaris?",
        answer:
          "Standard includes shared transport and open camp seating; VIP upgrades you to reserved lounge seating with table-served dining; Private 4x4 gives your group an exclusive vehicle and driver paced around your preferences.",
      },
      {
        question: "Is hotel pickup included in the listed starting price?",
        answer:
          "Pickup options vary by selected package and Dubai location. Your written quotation clearly states whether shared or private 4x4 pickup is included before payment.",
      },
      {
        question: "Can pregnant guests or young children join dune bashing?",
        answer:
          "Guests who are pregnant, have back or neck concerns, or travel with infants should skip dune bashing and request a direct camp transfer or calm scenic route.",
      },
    ],
    relatedSlugs: [
      "morning-desert-safari",
      "buggy-ride",
      "quad-bike-ride",
    ],
  },

  "morning-desert-safari": {
    slug: "morning-desert-safari",
    category: "adventures",
    categoryLabel: ADVENTURES_CATEGORY_LABEL,
    categoryHref: ADVENTURES_HUB_HREF,
    metaTitle: "Morning & Sunrise Desert Safari Dubai | Crisp Dunes & 4x4 Adventure",
    metaDescription:
      "Book a Morning or Sunrise Desert Safari in Dubai from AED 139. Crisp morning dunes, 4x4 dune bashing, sandboarding, camel ride, and optional quad biking.",
    eyebrow: "First Light & Morning · Dubai",
    h1: "Morning & Sunrise Desert Safari",
    lead: "Experience the Dubai desert at its coolest and quietest. Choose a golden-morning 4x4 adventure or an early sunrise departure across untouched sand ridges.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to book a Morning or Sunrise Desert Safari in Dubai.",
    hero: {
      src: "/images/opt/morning-desert-safari.webp",
      alt: "Morning desert safari across sunlit Dubai sand dunes",
    },
    facts: {
      duration: "Approx. 3–4 hours (morning)",
      pickup: "Tour-specific 4x4 pickup options",
      groupSize: "Shared or Private 4x4",
      priceDisplay: "From AED 139",
      priceFromAED: 139,
      priceBasis: "Quote confirms per person or per vehicle",
    },
    overview: {
      eyebrow: "Crisp Morning Air",
      title: "Untouched Dunes Before the Midday Heat",
      paragraphs: [
        "Ideal for travellers with evening dinner plans or tight Dubai itineraries, a Morning Desert Safari delivers dune bashing, sandboarding, and camel riding in cooler morning temperatures — returning you to the city by midday.",
        "For photographers and early risers, our Sunrise option departs before dawn to catch first light spreading across the desert horizon.",
      ],
      pillars: [
        {
          title: "Cooler Morning Light",
          description:
            "Enjoy crisp air and softer early sunlight across freshly wind-sculpted desert dunes.",
        },
        {
          title: "Action-Focused Itinerary",
          description:
            "4x4 dune bashing, sandboarding, and short camel rides without needing a full evening commitment.",
        },
        {
          title: "Optional Self-Drive Upgrades",
          description:
            "Add a morning quad bike or Can-Am buggy session while dune tracks are quiet.",
        },
        {
          title: "Back by Midday",
          description:
            "Return to your Dubai hotel with the entire afternoon and evening free.",
        },
      ],
    },
    packages: [
      {
        id: "morning-standard",
        name: "Morning Desert Safari Dubai",
        priceAED: 139,
        priceBasis: "Indicative starting rate; written quote confirms basis",
        summary: "Classic morning 4x4 dune drive with sandboarding and short camel ride.",
        highlights: [
          "Morning 4x4 dune bashing session",
          "Sandboarding & photo stops on high dunes",
          "Short camel ride & bottled water",
        ],
        badge: "Popular",
        image: "/images/opt/morning-desert-safari.webp",
        imageAlt: "Morning Desert Safari 4x4 dune drive in crisp Dubai desert daylight",
      },
      {
        id: "sunrise",
        name: "Sunrise Desert Safari Dubai",
        priceAED: 165,
        priceBasis: "Indicative starting rate; written quote confirms basis",
        summary: "Early pre-dawn departure to watch sunrise break over Dubai's quiet red dunes.",
        highlights: [
          "Pre-dawn desert arrival for sunrise views",
          "Guided 4x4 dune drive & sandboarding",
          "Camel ride & tranquil morning photo stops",
        ],
        badge: "First Light",
        image: "/images/opt/sunrise-desert-safari.webp",
        imageAlt: "First-light sunrise over tranquil red sand dunes in the Dubai desert",
      },
    ],
    inclusions: [
      "Experienced desert driver in an air-conditioned 4x4 vehicle",
      "Morning or sunrise dune drive and scenic photography stops",
      "Sandboarding and short camel ride",
      "Bottled drinking water and written confirmation of pickup/inclusions",
    ],
    exclusions: [
      "Hotel pickup unless confirmed in your written quotation",
      "Quad biking, dune buggy rides, or breakfast upgrades unless requested",
    ],
    itinerary: [
      {
        stage: "Early Morning",
        title: "Departure from Dubai",
        description:
          "Depart at your confirmed morning or pre-dawn pickup time toward the open desert.",
      },
      {
        stage: "Dunes",
        title: "4x4 Dune Bashing & Sunrise",
        description:
          "Enjoy energetic dune driving and pause on a high crest for crisp morning photos.",
      },
      {
        stage: "Activities",
        title: "Sandboarding & Camel Ride",
        description:
          "Try sandboarding down smooth ridges, enjoy a camel ride, or add an optional quad session.",
      },
      {
        stage: "Late Morning",
        title: "Return to Your Hotel",
        description:
          "Head back to Dubai in time for lunch and afternoon plans.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/morning-desert-safari.webp",
        alt: "Morning desert safari in Dubai",
        caption: "Crisp morning dunes",
      },
      {
        src: "/images/opt/sunrise-desert-safari.webp",
        alt: "Sunrise breaking across Dubai desert dunes",
        caption: "First light over the sand",
      },
      {
        src: "/images/opt/camel-desert-safari.webp",
        alt: "Morning camel ride across Dubai dunes",
        caption: "Quiet morning pace",
      },
    ],
    faqs: [
      {
        question: "Does the Morning Desert Safari include BBQ dinner or shows?",
        answer:
          "No — live shows and BBQ dinner run during the Evening Desert Safari. Morning safaris focus on cooler-weather dune driving, sandboarding, camel rides, and optional quad/buggy rides.",
      },
      {
        question: "What time does the Sunrise Desert Safari start?",
        answer:
          "Sunrise pickup shifts seasonally with dawn (typically between 4:30 AM and 5:45 AM). Your exact window is confirmed in writing before your tour.",
      },
    ],
    relatedSlugs: [
      "evening-desert-safari",
      "hot-air-balloon-dubai",
      "quad-bike-ride",
    ],
  },

  "overnight-desert-safari": {
    slug: "overnight-desert-safari",
    category: "adventures",
    categoryLabel: ADVENTURES_CATEGORY_LABEL,
    categoryHref: ADVENTURES_HUB_HREF,
    metaTitle: "Overnight Desert Safari Dubai | Sleep Under the Stars & Sunrise Breakfast",
    metaDescription:
      "Book an Overnight Desert Safari in Dubai from AED 299. Enjoy evening dune bashing, BBQ dinner, overnight desert camp stay beneath the stars, and morning breakfast.",
    eyebrow: "Dusk to Dawn · Dubai",
    h1: "Overnight Desert Safari Dubai",
    lead: "Stay after the evening camps grow quiet. Combine a full golden-hour safari and BBQ dinner with a peaceful overnight stay beneath the desert stars and sunrise breakfast.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to book an Overnight Desert Safari in Dubai.",
    hero: {
      src: "/images/opt/overnight-desert-safari.webp",
      alt: "Overnight desert safari camp glowing beneath Dubai's night sky",
    },
    facts: {
      duration: "Approx. 16–18 hours (afternoon to next morning)",
      pickup: "Tour-specific 4x4 pickup & morning return",
      groupSize: "Couples, families & private groups",
      priceDisplay: "From AED 299",
      priceFromAED: 299,
      priceBasis: "Quote confirms per person or per tent",
    },
    overview: {
      eyebrow: "Evening Into Morning",
      title: "Experience Both Sunset and First Light in the Dunes",
      paragraphs: [
        "Once day visitors depart, the desert reveals its calmest side. An Overnight Desert Safari pairs our full evening safari experience with comfortable overnight camp accommodation, stargazing stillness, and a freshly prepared morning breakfast.",
        "Sleeping arrangements, bedding, camp facilities, and transfer timings are confirmed clearly in your written quotation before booking.",
      ],
      pillars: [
        {
          title: "Full Evening Safari Included",
          description:
            "4x4 dune bashing, sunset stop, sandboarding, camel ride, BBQ dinner, and live evening shows.",
        },
        {
          title: "Quiet Night Under the Stars",
          description:
            "Unwind beside the camp after evening guests depart and enjoy the stillness of the night desert.",
        },
        {
          title: "Prepared Overnight Tents",
          description:
            "Sleeping bags, blankets, and tent setups confirmed in writing for your group size.",
        },
        {
          title: "Sunrise & Morning Breakfast",
          description:
            "Wake to desert sunrise light with hot coffee, tea, and breakfast before returning to Dubai.",
        },
      ],
    },
    inclusions: [
      "Full evening desert safari (4x4 dune drive, sunset stop, sandboarding, short camel ride)",
      "Open-air BBQ dinner and evening camp entertainment",
      "Overnight desert camp stay with bedding/tent setup per confirmed package",
      "Morning breakfast, tea, and coffee before return transfer",
    ],
    exclusions: [
      "Pickup arrangements unless stated in your written quotation",
      "Private luxury glamping upgrades, quad biking, or buggy rides (available on request)",
    ],
    itinerary: [
      {
        stage: "Afternoon",
        title: "Red Dunes Safari & Sunset",
        description:
          "Head into the dunes for 4x4 driving, sandboarding, and golden-hour photography.",
      },
      {
        stage: "Evening",
        title: "BBQ Dinner & Live Shows",
        description:
          "Enjoy Arabian hospitality, freshly grilled dinner, and camp entertainment.",
      },
      {
        stage: "Night",
        title: "Stargazing & Overnight Stay",
        description:
          "Settle into your desert camp tent under clear night skies once the camp quietens.",
      },
      {
        stage: "Morning",
        title: "Sunrise Breakfast & Return",
        description:
          "Watch sunrise over the dunes, enjoy breakfast, and return to Dubai mid-morning.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/overnight-desert-safari.webp",
        alt: "Overnight desert camp beneath Dubai's night sky",
        caption: "Sleep beneath the stars",
      },
      {
        src: "/images/opt/sunrise-desert-safari.webp",
        alt: "Desert sunrise view after an overnight camp stay",
        caption: "Wake to sunrise",
      },
      {
        src: "/images/opt/vip-desert-safari.webp",
        alt: "Comfortable desert camp seating in Dubai",
        caption: "Evening camp hospitality",
      },
    ],
    faqs: [
      {
        question: "What should I pack for an Overnight Desert Safari?",
        answer:
          "Bring comfortable layers (especially a warm jacket from November to March), personal toiletries, a phone charger/power bank, and closed or easy slip-on footwear.",
      },
      {
        question: "Are bathroom facilities available at the overnight camp?",
        answer:
          "Yes, camp restroom facilities are available. Exact camp amenities and tent type are confirmed in your written proposal before payment.",
      },
    ],
    relatedSlugs: [
      "stargazing-desert-dinner-dubai",
      "evening-desert-safari",
      "vip-desert-camp-dining-dubai",
    ],
  },

  "hummer-desert-safari": {
    slug: "hummer-desert-safari",
    category: "adventures",
    categoryLabel: ADVENTURES_CATEGORY_LABEL,
    categoryHref: ADVENTURES_HUB_HREF,
    metaTitle: "Hummer H2 Desert Safari Dubai | Iconic 4x4 Dune Adventure",
    metaDescription:
      "Book a Hummer H2 Desert Safari in Dubai from AED 799. Experience Lahbab's red dunes in an iconic Hummer H2 with sunset stops and desert camp BBQ dining.",
    eyebrow: "Iconic 4x4 · Dubai",
    h1: "Hummer H2 Desert Safari Dubai",
    lead: "Command the dunes in an unmistakable Hummer H2. Pair a head-turning private or VIP desert transfer with red-dune driving, sunset photography, and evening camp hospitality.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to enquire about the Hummer H2 Desert Safari in Dubai.",
    hero: {
      src: "/images/opt/hummer-desert-safari.webp",
      alt: "Hummer H2 4x4 crossing Dubai's desert dunes",
    },
    facts: {
      duration: "Approx. 6 hours (afternoon to evening)",
      pickup: "Confirmed Hummer H2 pickup in Dubai",
      groupSize: "Private or small group vehicle",
      priceDisplay: "From AED 799",
      priceFromAED: 799,
      priceBasis: "Written quote confirms per vehicle or per person",
    },
    overview: {
      eyebrow: "Distinctive Presence",
      title: "Bold 4x4 Comfort Across Dubai's Dunes",
      paragraphs: [
        "For guests seeking something more distinctive than a standard safari SUV, the Hummer H2 delivers unmistakable presence from hotel pickup to high-dune photo stops.",
        "Enjoy red-dune driving with an experienced local desert driver, followed by sunset photography, sandboarding, camel rides, and evening BBQ dinner.",
      ],
      pillars: [
        {
          title: "Iconic Hummer H2 Vehicle",
          description:
            "Travel from Dubai into the red dunes in a spacious, attention-grabbing Hummer H2.",
        },
        {
          title: "Experienced Desert Driver",
          description:
            "Dune-driving intensity is adjusted to your comfort level, from scenic ridges to lively crests.",
        },
        {
          title: "Sunset & Camp Hospitality",
          description:
            "Includes golden-hour photo stops, sandboarding, short camel ride, and evening BBQ dinner.",
        },
        {
          title: "VIP Upgrades Available",
          description:
            "Ask about adding VIP camp table service or private desert dining to your Hummer itinerary.",
        },
      ],
    },
    inclusions: [
      "Hummer H2 desert safari journey with experienced local driver",
      "Red-dune driving session and sunset photo stop",
      "Sandboarding, short camel ride, and desert camp access",
      "Evening BBQ dinner, refreshments, and live camp entertainment",
    ],
    exclusions: [
      "Quad biking, dune buggy add-ons, or VIP table upgrades unless stated in your written quote",
    ],
    itinerary: [
      {
        stage: "Afternoon",
        title: "Hummer H2 Pickup",
        description:
          "Meet your driver in an air-conditioned Hummer H2 and depart toward the Dubai desert.",
      },
      {
        stage: "Sunset",
        title: "Red-Dune Drive & Photos",
        description:
          "Climb Lahbab's dunes and pause for memorable golden-hour photos alongside the Hummer.",
      },
      {
        stage: "Evening",
        title: "Camp Dining & Shows",
        description:
          "Unwind at the desert camp with camel rides, BBQ dinner, and live entertainment.",
      },
      {
        stage: "Night",
        title: "Return to Dubai",
        description:
          "Transfer back to your hotel in comfort.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/hummer-desert-safari.webp",
        alt: "Hummer H2 desert safari in Dubai",
        caption: "Iconic Hummer H2",
      },
      {
        src: "/images/opt/evening-desert-safari.webp",
        alt: "Golden hour over Dubai's red dunes",
        caption: "Sunset on the ridges",
      },
      {
        src: "/images/opt/vip-desert-safari.webp",
        alt: "Desert camp evening hospitality",
        caption: "Evening camp dining",
      },
    ],
    faqs: [
      {
        question: "Is the AED 799 Hummer rate per vehicle or per person?",
        answer:
          "Your written quotation will clearly confirm the exact price basis (private vehicle vs per seat) and passenger capacity for your date before payment.",
      },
      {
        question: "Can we request VIP camp seating with the Hummer H2 Safari?",
        answer:
          "Yes — let our team know when enquiring and we will include VIP lounge seating and table service in your quote.",
      },
    ],
    relatedSlugs: [
      "evening-desert-safari",
      "buggy-ride",
      "vip-desert-camp-dining-dubai",
    ],
  },

  "quad-bike-ride": {
    slug: "quad-bike-ride",
    category: "adventures",
    categoryLabel: ADVENTURES_CATEGORY_LABEL,
    categoryHref: ADVENTURES_HUB_HREF,
    metaTitle: "Quad Bike Dubai | 350CC Open Desert & Yamaha Raptor 700CC Tours",
    metaDescription:
      "Ride a quad bike in Dubai's open desert from AED 140. Compare 350CC open-desert rides, guided desert tours, and Yamaha Raptor 700CC experiences.",
    eyebrow: "Self-Ride Off-Road · Dubai",
    h1: "Quad Bike & Raptor 700CC Tours",
    lead: "Take control across open red sand dunes. Choose from accessible 350CC automatic quads, extended open-desert guided trails, or the manual-clutch Yamaha Raptor 700CC for experienced riders.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to book a Quad Bike or Raptor 700CC ride in Dubai.",
    hero: {
      src: "/images/opt/quad-bike-tour.webp",
      alt: "Quad bike rider carving across Dubai's open desert dunes",
    },
    facts: {
      duration: "30 min, 60 min, or half-day combos",
      pickup: "Optional 4x4 hotel transfers",
      groupSize: "Solo riders, couples & groups",
      priceDisplay: "From AED 140",
      priceFromAED: 140,
      priceBasis: "Quote confirms per bike & ride duration",
    },
    overview: {
      eyebrow: "Open-Desert Riding",
      title: "Marshal-Led Trails Beyond Enclosed Tracks",
      paragraphs: [
        "Forget tight circular fenced rings — our guided quad bike tours head out into rolling open-desert dunes led by experienced marshals who match the trail pace to your group.",
        "Helmets, goggles, and pre-ride safety briefings are supplied before every departure. Compare our three quad bike tiers below.",
      ],
      pillars: [
        {
          title: "Three Performance Tiers",
          description:
            "Start smoothly on an automatic 350CC quad or step up to the high-torque Yamaha Raptor 700CC.",
        },
        {
          title: "Marshal-Guided Convoys",
          description:
            "Every ride is led by an experienced desert guide who reads the terrain and sets a safe pace.",
        },
        {
          title: "Safety Gear Supplied",
          description:
            "Helmets, goggles, and a clear pre-ride control briefing are included before entering the dunes.",
        },
        {
          title: "Morning or Sunset Slots",
          description:
            "Ride in crisp morning air or time your session for golden hour — optionally paired with an Evening Safari.",
        },
      ],
    },
    packages: [
      {
        id: "quad-350cc",
        name: "350CC Open-Desert Quad Bike Ride",
        priceAED: 140,
        priceBasis: "Indicative starting rate; written quote confirms duration & basis",
        summary: "Accessible automatic 350CC ATV ideal for first-time and intermediate desert riders.",
        highlights: [
          "Automatic 350CC quad bike",
          "Helmet, goggles & marshal briefing",
          "Guided open-desert dune trail",
        ],
        badge: "Popular",
        image: "/images/opt/quad-bike-tour.webp",
        imageAlt: "350CC automatic quad bike riding across Dubai open desert dunes",
      },
      {
        id: "open-desert",
        name: "Quad Bike Open Desert Tour",
        priceAED: 260,
        priceBasis: "Indicative starting rate; written quote confirms duration & basis",
        summary: "Extended guided open-desert quad adventure across deeper red-dune ridges.",
        highlights: [
          "Extended open-dune trail duration",
          "Scenic high-ridge photography stops",
          "Marshal escort & chilled refreshments",
        ],
        image: "/images/opt/dubai-dunes-sunset-hd.webp",
        imageAlt: "Open-desert red sand dune trail for extended quad biking in Dubai",
      },
      {
        id: "raptor-700cc",
        name: "Raptor 700CC Yamaha Ride",
        priceAED: 440,
        priceBasis: "Indicative starting rate; written quote confirms duration & basis",
        summary: "High-performance manual-gear Yamaha Raptor 700CC built for experienced off-road riders.",
        highlights: [
          "Yamaha Raptor 700CC flagship ATV",
          "Dedicated marshal-led red-dune route",
          "Full protective gear & safety briefing",
        ],
        badge: "Pro Spec",
        image: "/images/opt/raptor-700cc.webp",
        imageAlt: "Yamaha Raptor 700CC high-performance ATV on Dubai red dunes",
      },
    ],
    inclusions: [
      "Selected quad bike / Yamaha Raptor 700CC with fuel for your booked duration",
      "Helmet, goggles, and pre-ride marshal briefing",
      "Guided open-desert dune route with photo stops",
      "Bottled water and refreshments at the desert base",
    ],
    exclusions: [
      "Hotel pickup and drop-off (available as an optional transfer unless stated in your written quote)",
      "Evening desert camp BBQ dinner unless booked as a combo",
    ],
    safetyNotice: OFFROAD_SAFETY_NOTICE,
    itinerary: [
      {
        stage: "Arrival",
        title: "Base Check-In & Gear Up",
        description:
          "Arrive at our desert base, get fitted with helmet and goggles, and review safety rules.",
      },
      {
        stage: "Briefing",
        title: "Controls & Practice",
        description:
          "Test throttle, braking, and stance on flat sand under marshal supervision.",
      },
      {
        stage: "Ride",
        title: "Open-Desert Dune Trail",
        description:
          "Follow your marshal across sweeping red dunes with photo stops on high crests.",
      },
      {
        stage: "Finish",
        title: "Refreshments & Optional Safari",
        description:
          "Cool down at base with water before your return transfer or evening safari continuation.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/quad-bike-tour.webp",
        alt: "Quad bike tour across Dubai dunes",
        caption: "Open-desert trails",
      },
      {
        src: "/images/opt/raptor-700cc.webp",
        alt: "Yamaha Raptor 700CC riding Dubai's red dunes",
        caption: "Yamaha Raptor 700CC",
      },
      {
        src: "/images/opt/evening-desert-safari.webp",
        alt: "Golden hour across Lahbab red dunes",
        caption: "Golden-hour dunes",
      },
    ],
    faqs: [
      {
        question: "Do I need a driving licence to ride a quad bike in Dubai?",
        answer:
          "Driver minimum age and licence eligibility depend on the selected vehicle and operator rules. Our team will confirm the exact requirements in writing before you pay.",
      },
      {
        question: "Should I choose the 350CC automatic or the Yamaha Raptor 700CC?",
        answer:
          "Choose the 350CC automatic if it is your first time riding in sand. The Yamaha Raptor 700CC has a manual clutch and high power, best suited to riders with prior off-road or motorcycle experience.",
      },
    ],
    relatedSlugs: [
      "buggy-ride",
      "evening-desert-safari",
      "morning-desert-safari",
    ],
  },

  "buggy-ride": {
    slug: "buggy-ride",
    category: "adventures",
    categoryLabel: ADVENTURES_CATEGORY_LABEL,
    categoryHref: ADVENTURES_HUB_HREF,
    metaTitle: "Dune Buggy & Can-Am Maverick X3 Dubai | Self-Drive Red Dunes",
    metaDescription:
      "Drive a Dune Buggy or Can-Am Maverick X3 across Dubai's red dunes from AED 490. 2-seater and 4-seater options with roll cages, marshals, and safety gear.",
    eyebrow: "Self-Drive Flagship · Dubai",
    h1: "Can-Am & Dune Buggy Experiences",
    lead: "Take the wheel of a purpose-built desert buggy across Lahbab's towering red dunes. Available in 2-seater and 4-seater configurations with full roll cages, harness seats, and marshal guidance.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to enquire about a Can-Am or Dune Buggy ride in Dubai.",
    hero: {
      src: "/images/opt/dune-buggy-dubai.webp",
      alt: "Can-Am dune buggy driving across Dubai's red sand dunes",
    },
    facts: {
      duration: "60 min, 2 hours, or sunset combos",
      pickup: "Optional private 4x4 hotel transfer",
      groupSize: "1, 2, or 4-seater buggies",
      priceDisplay: "From AED 490",
      priceFromAED: 490,
      priceBasis: "Written quote confirms per buggy & duration",
    },
    overview: {
      eyebrow: "Own the Dunes",
      title: "Engineered for High Red Dunes",
      paragraphs: [
        "Built specifically for deep desert sand with long-travel suspension, roll cages, and bucket harnesses, our dune buggies let couples, friends, or families share the thrill of self-driving side by side.",
        "Every departure is escorted by an experienced desert marshal who leads your convoy across scenic ridges and wide bowls.",
      ],
      pillars: [
        {
          title: "Can-Am Maverick X3 & Polaris Options",
          description:
            "Choose our accessible Dune Buggy Adventure or step up to the turbocharged Can-Am Maverick X3.",
        },
        {
          title: "2-Seater & 4-Seater Layouts",
          description:
            "Share the drive with a partner or bring the family together in a 4-seater side-by-side.",
        },
        {
          title: "Full Roll Cage & Gear",
          description:
            "Equipped with harnesses, helmets, goggles, and a thorough pre-ride marshal briefing.",
        },
        {
          title: "Pair With Desert Dining",
          description:
            "Combine a golden-hour buggy ride with a Private Desert Dinner or Evening Safari camp.",
        },
      ],
    },
    packages: [
      {
        id: "dune-buggy",
        name: "Dune Buggy Dubai Adventure",
        priceAED: 490,
        priceBasis: "Indicative starting rate; written quote confirms seats & duration",
        summary: "Self-drive desert buggy adventure across open red dunes with full safety gear and marshal escort.",
        highlights: [
          "Purpose-built desert dune buggy",
          "Helmet, goggles & marshal-led convoy",
          "High-dune photo stops & refreshments",
        ],
        image: "/images/opt/dune-buggy-dubai.webp",
        imageAlt: "Self-drive desert dune buggy climbing red sand dunes in Dubai",
      },
      {
        id: "can-am-x3",
        name: "Can-Am Maverick X3 Buggy",
        priceAED: 750,
        priceBasis: "Indicative starting rate; written quote confirms 2/4-seater & duration",
        summary: "Flagship turbocharged Can-Am Maverick X3 built for effortless power over Lahbab's tallest dunes.",
        highlights: [
          "Turbocharged Can-Am Maverick X3 (2- or 4-seater)",
          "Long-travel desert suspension & roll cage",
          "Dedicated marshal escort & scenic ridge stops",
        ],
        badge: "Flagship",
        image: "/images/opt/can-am-maverick-x3.webp",
        imageAlt: "Turbocharged Can-Am Maverick X3 desert buggy on Lahbab red dunes in Dubai",
      },
    ],
    inclusions: [
      "Selected Dune Buggy or Can-Am Maverick X3 with fuel for your confirmed duration",
      "Helmets, goggles, and pre-ride safety & controls briefing",
      "Experienced desert marshal leading your convoy",
      "Refreshments at the desert base lounge",
    ],
    exclusions: [
      "Private 4x4 hotel pickup and return (available as an optional transfer unless stated in your quote)",
      "Optional damage waiver or evening camp dinner add-ons",
    ],
    safetyNotice: OFFROAD_SAFETY_NOTICE,
    itinerary: [
      {
        stage: "Check-In",
        title: "Welcome & Gear Fitting",
        description:
          "Arrive at our Lahbab desert base, complete check-in, and get fitted with helmet and goggles.",
      },
      {
        stage: "Briefing",
        title: "Marshal Controls Walkthrough",
        description:
          "Review steering, throttle modulation, convoy spacing, and dune-crest etiquette.",
      },
      {
        stage: "Drive",
        title: "Red-Dune Self-Drive",
        description:
          "Carve across sweeping sand bowls and pause on high ridges for panoramic photos.",
      },
      {
        stage: "Wrap-Up",
        title: "Lounge Refreshments",
        description:
          "Return to base for chilled water and optional continuation to desert dining or camp.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/dune-buggy-dubai.webp",
        alt: "Dune buggy driving over Dubai red dunes",
        caption: "Self-drive red dunes",
      },
      {
        src: "/images/opt/can-am-maverick-x3.webp",
        alt: "Can-Am Maverick X3 desert buggy in Dubai",
        caption: "Can-Am Maverick X3",
      },
      {
        src: "/images/opt/premium-red-dunes-safari.webp",
        alt: "Panoramic red sand dunes in Lahbab, Dubai",
        caption: "Lahbab desert terrain",
      },
    ],
    faqs: [
      {
        question: "Can two drivers share a 2-seater buggy and swap mid-ride?",
        answer:
          "Yes, eligible drivers can swap at our scenic midpoint stop subject to operator age and eligibility rules confirmed before booking.",
      },
      {
        question: "What is the best time of day for a Dune Buggy ride?",
        answer:
          "Early morning offers cooler air and smooth sand; late afternoon captures dramatic golden-hour shadows across the red dunes.",
      },
    ],
    relatedSlugs: [
      "quad-bike-ride",
      "evening-desert-safari",
      "hummer-desert-safari",
    ],
  },

  "hot-air-balloon-dubai": {
    slug: "hot-air-balloon-dubai",
    category: "adventures",
    categoryLabel: ADVENTURES_CATEGORY_LABEL,
    categoryHref: ADVENTURES_HUB_HREF,
    metaTitle: "Hot Air Balloon Dubai | Sunrise Flight Over the Desert Dunes",
    metaDescription:
      "Float above Dubai's desert dunes at sunrise on a Hot Air Balloon flight from AED 980. Confirm flight availability, pickup, and inclusions in writing.",
    eyebrow: "Aerial Sunrise · Dubai",
    h1: "Hot Air Balloon Dubai",
    lead: "Drift silently above golden desert ridges as the sun rises over the Hajar Mountains. A serene bucket-list morning flight paired with clear pre-flight coordination.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to enquire about a Sunrise Hot Air Balloon flight in Dubai.",
    hero: {
      src: "/images/opt/hot-air-balloon.webp",
      alt: "Hot air balloon floating over the Dubai desert at sunrise",
    },
    facts: {
      duration: "Approx. 4–5 hours total (pre-dawn to mid-morning)",
      pickup: "Confirmed pre-dawn transfer options",
      groupSize: "Shared basket or private charter",
      priceDisplay: "From AED 980",
      priceFromAED: 980,
      priceBasis: "Indicative starting rate; confirmed in written quote",
    },
    overview: {
      eyebrow: "Above the Horizon",
      title: "A Quiet Sunrise Perspective Over the Desert",
      paragraphs: [
        "Few experiences match the stillness of floating thousands of feet above Dubai's rolling sand sea as dawn colours the dunes below.",
        "Because hot air balloon flights depend on weather, wind, and civil aviation clearance, we confirm exact flight dates, weight/age guidelines, and transfer timings clearly in writing before booking.",
      ],
      pillars: [
        {
          title: "Sunrise Desert Views",
          description:
            "Watch first light illuminate endless dunes and distant mountain silhouettes from an elevated vantage point.",
        },
        {
          title: "Weather-Safe Operations",
          description:
            "Flights operate strictly under favourable morning wind and visibility conditions.",
        },
        {
          title: "Optional Breakfast & Upgrades",
          description:
            "Ask about packages that pair your flight with desert breakfast or falconry demonstrations.",
        },
        {
          title: "Private Basket Enquiries",
          description:
            "Planning a proposal or family milestone? Ask about private basket charter availability.",
        },
      ],
    },
    inclusions: [
      "Sunrise hot air balloon flight over the Dubai desert (flight duration subject to wind conditions)",
      "Pre-flight safety briefing and experienced pilot operation",
      "Written quotation confirming exact transfer, breakfast, and cancellation/weather terms",
    ],
    exclusions: [
      "Hotel pickup unless explicitly confirmed in your written package",
      "Private charter upgrades or in-flight photography packages unless requested",
    ],
    itinerary: [
      {
        stage: "Pre-Dawn",
        title: "Transfer to Launch Site",
        description:
          "Depart early before sunrise and arrive at the desert launch area for balloon inflation.",
      },
      {
        stage: "Sunrise",
        title: "Ascent Over the Dunes",
        description:
          "Lift off gently as dawn breaks and drift across the desert horizon.",
      },
      {
        stage: "Landing",
        title: "Touchdown & Refreshments",
        description:
          "Land smoothly in the dunes where ground crews meet the basket.",
      },
      {
        stage: "Morning",
        title: "Return to Dubai",
        description:
          "Head back to your hotel by mid-morning with the rest of your day open.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/hot-air-balloon.webp",
        alt: "Hot air balloon over Dubai desert at sunrise",
        caption: "Dawn above the dunes",
      },
      {
        src: "/images/opt/sunrise-desert-safari.webp",
        alt: "First light across Dubai sand dunes",
        caption: "First light",
      },
      {
        src: "/images/opt/morning-desert-safari.webp",
        alt: "Sunlit Dubai desert landscape",
        caption: "A wide-open horizon",
      },
    ],
    faqs: [
      {
        question: "What happens if weather cancels our balloon flight?",
        answer:
          "Safety always comes first. If morning wind or fog prevents takeoff, your written booking terms outline rescheduling or refund options clearly.",
      },
      {
        question: "Are there age, height, or medical restrictions?",
        answer:
          "Yes — hot air balloon operators enforce minimum/maximum age, height, and medical guidelines (including pregnancy restrictions). We confirm all rules before payment.",
      },
    ],
    relatedSlugs: [
      "dubai-helicopter-skyline-tour",
      "morning-desert-safari",
      "desert-proposal-dinner-dubai",
    ],
  },

  "dubai-helicopter-skyline-tour": {
    slug: "dubai-helicopter-skyline-tour",
    category: "adventures",
    categoryLabel: ADVENTURES_CATEGORY_LABEL,
    categoryHref: ADVENTURES_HUB_HREF,
    metaTitle: "Dubai Helicopter Skyline Tour | Scenic Flights Over Palm & Burj Khalifa",
    metaDescription:
      "Book a Dubai Helicopter Skyline Tour from AED 660. Aerial views of Palm Jumeirah, Burj Al Arab, Atlantis, and Downtown Dubai with clear flight-time options.",
    eyebrow: "Aerial Sightseeing · Dubai",
    h1: "Dubai Helicopter Skyline Tour",
    lead: "See Dubai's architectural icons from the sky. Scenic helicopter flights soaring over Palm Jumeirah, Burj Al Arab, the World Islands, and Downtown Dubai.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to enquire about a Dubai Helicopter Skyline Tour.",
    hero: {
      src: "/images/opt/dubai-helicopter-tour.webp",
      alt: "Helicopter flying above Dubai's coastline and iconic skyline",
    },
    facts: {
      duration: "12, 17, 22, or 30-minute flight options",
      pickup: "Helipad check-in (optional private transfer)",
      groupSize: "Shared seat or private helicopter",
      priceDisplay: "From AED 660",
      priceFromAED: 660,
      priceBasis: "Indicative starting rate per seat; confirmed in quote",
    },
    overview: {
      eyebrow: "Skyline From Above",
      title: "Iconic Landmarks in One Sweeping Flight",
      paragraphs: [
        "Lift off from Dubai's helipad for uninterrupted aerial views across the coastline, Palm Jumeirah, Atlantis, Burj Al Arab, and the Burj Khalifa skyline.",
        "Choose between concise 12-minute coastal loops or extended 22- and 30-minute citywide routes, on a shared-seat or private-charter basis.",
      ],
      pillars: [
        {
          title: "Multiple Flight Durations",
          description:
            "Select 12, 17, 22, or 30-minute routes depending on how much of the city and coastline you want to cover.",
        },
        {
          title: "Shared or Private Charter",
          description:
            "Book individual seats or reserve the full helicopter for couples, families, or VIP guests.",
        },
        {
          title: "Clear Check-In Guidance",
          description:
            "We confirm helipad location, required passport/ID check-in windows, and weight-balance rules upfront.",
        },
        {
          title: "Pair With Evening Dining",
          description:
            "Combine a daytime skyline flight with a Private Desert Dinner or Marina Cruise later that evening.",
        },
      ],
    },
    inclusions: [
      "Scenic helicopter flight for your confirmed route duration",
      "Helipad lounge check-in and pre-flight safety briefing",
      "Written confirmation of flight slot, helipad directions, and ID requirements",
    ],
    exclusions: [
      "Hotel pickup and drop-off (optional private chauffeur available on request)",
      "Helipad souvenir photos or private-charter upgrades unless specified",
    ],
    itinerary: [
      {
        stage: "Check-In",
        title: "Helipad Arrival & Security",
        description:
          "Arrive 45 minutes prior with original passport or Emirates ID for check-in and briefing.",
      },
      {
        stage: "Takeoff",
        title: "Coastline & Palm Jumeirah",
        description:
          "Ascend for sweeping views of Atlantis, Palm Jumeirah, and Burj Al Arab.",
      },
      {
        stage: "Skyline",
        title: "Downtown & Burj Khalifa",
        description:
          "Extended routes continue over Business Bay, Dubai Creek, and the Burj Khalifa skyline.",
      },
      {
        stage: "Landing",
        title: "Touchdown at Helipad",
        description:
          "Return smoothly to the helipad lounge.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/dubai-helicopter-tour.webp",
        alt: "Helicopter flying over Dubai skyline",
        caption: "Aerial Dubai skyline",
      },
      {
        src: "/images/opt/dubai-city-tour.webp",
        alt: "Dubai architectural skyline and landmarks",
        caption: "Iconic landmarks",
      },
      {
        src: "/images/opt/dhow-cruise-marina.webp",
        alt: "Dubai Marina waterfront skyline",
        caption: "Marina & coast",
      },
    ],
    faqs: [
      {
        question: "What identification is required for a helicopter flight in Dubai?",
        answer:
          "All passengers must carry their original passport (or Emirates ID for UAE residents) for helipad security check-in.",
      },
      {
        question: "Are seat assignments guaranteed?",
        answer:
          "Helicopter seating is assigned by the pilot based on passenger weight distribution for flight safety.",
      },
    ],
    relatedSlugs: [
      "hot-air-balloon-dubai",
      "dubai-city-tour",
      "marina-cruise-dinner",
    ],
  },
};

export const DESERT_ADVENTURES_HUB = {
  metaTitle: "Desert Adventures & Safaris in Dubai | Private Desert Safari",
  metaDescription:
    "Explore Dubai desert safaris, Can-Am dune buggies, quad bike tours, Hummer H2 safaris, hot air balloons, and helicopter skyline flights. From AED 99.",
  eyebrow: "Open Dunes & Skies · Dubai",
  h1: "Desert Safaris & UAE Adventures",
  lead: "From golden-hour red-dune safaris and self-drive Can-Am buggies to sunrise hot air balloons and skyline helicopter flights — clear starting rates and upfront written quotes.",
  heroImage: "/images/opt/evening-desert-safari.webp",
  heroAlt: "Dubai desert safari crossing golden red dunes at sunset",
  faqs: [
    {
      question: "Which desert adventure is best for first-time visitors to Dubai?",
      answer:
        "The Evening Desert Safari (from AED 99) gives you the most complete introduction — 4x4 red-dune driving, sunset stop, camel ride, and BBQ dinner. Add a 350CC quad bike or upgrade to VIP seating for extra comfort.",
    },
    {
      question: "Are displayed starting rates per person or per vehicle?",
      answer:
        "Shared safaris and tickets are typically priced per person, while private 4x4s, buggies, and quad bikes can be priced per vehicle. Your written quote always confirms the exact price basis before payment.",
    },
    {
      question: "Can I book a private 4x4 just for my family?",
      answer:
        "Yes — our Private Desert Safari for Family (from AED 680) and Hummer H2 Safari (from AED 799) both offer private-vehicle options tailored to your family's pace.",
    },
  ],
};
