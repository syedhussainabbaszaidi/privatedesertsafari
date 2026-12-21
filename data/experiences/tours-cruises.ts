import type { ExperienceData } from "./types";

const TOURS_HUB_HREF = "/uae-tours-cruises/";
const TOURS_CATEGORY_LABEL = "UAE Tours & Cruises";

export const TOURS_CRUISES_EXPERIENCES: Record<string, ExperienceData> = {
  "dubai-city-tour": {
    slug: "dubai-city-tour",
    category: "tours",
    categoryLabel: TOURS_CATEGORY_LABEL,
    categoryHref: TOURS_HUB_HREF,
    metaTitle: "Dubai City Tour | Half-Day & Full-Day Guided Landmarks Itinerary",
    metaDescription:
      "Explore Old and Modern Dubai from AED 99. Compare Half-Day and Full-Day Dubai City Tours covering Al Fahidi, Jumeirah, Palm Jumeirah, and Downtown.",
    eyebrow: "City Sightseeing · Dubai",
    h1: "Dubai City Tour",
    lead: "Experience the contrast of heritage souks and modern architectural icons. Choose a concise half-day highlight loop or an unhurried full-day guided exploration of Dubai.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to book a Dubai City Tour.",
    hero: {
      src: "/images/opt/dubai-city-tour.webp",
      alt: "Dubai skyline and iconic landmarks along Sheikh Zayed Road",
    },
    facts: {
      duration: "Half-Day (4–5 hrs) or Full-Day (8 hrs)",
      pickup: "Shared or Private Dubai pickup options",
      groupSize: "Shared coach or Private vehicle",
      priceDisplay: "From AED 99",
      priceFromAED: 99,
      priceBasis: "Written quote confirms shared vs private basis",
    },
    overview: {
      eyebrow: "Old Meets New",
      title: "Heritage Quarters to Iconic Skyline",
      paragraphs: [
        "Our Dubai City Tour connects the historic trading districts of Dubai Creek and Al Fahidi with Jumeirah's coastline, Palm Jumeirah, Dubai Marina, and Downtown's soaring landmarks.",
        "Whether you prefer a structured shared coach itinerary or a private chauffeur-driven vehicle paced around your photo stops, every stop and inclusion is confirmed in writing before payment.",
      ],
      pillars: [
        {
          title: "Historic Dubai Heritage",
          description:
            "Discover Al Fahidi's wind-tower alleys, traditional Creek crossings, and the atmosphere of Old Dubai.",
        },
        {
          title: "Jumeirah & Palm Photo Stops",
          description:
            "Capture coastal views of Jumeirah Mosque, Burj Al Arab, Atlantis The Palm, and Dubai Marina.",
        },
        {
          title: "Downtown & Modern Icons",
          description:
            "See the Museum of the Future exterior, Sheikh Zayed Road skyline, and Downtown Dubai.",
        },
        {
          title: "Half-Day or Full-Day Pace",
          description:
            "Choose a crisp morning tour or extend into a full-day itinerary with optional attraction tickets.",
        },
      ],
    },
    packages: [
      {
        id: "half-day",
        name: "Dubai City Tour (Half-Day)",
        priceAED: 99,
        priceBasis: "Indicative starting rate; written quote confirms basis",
        summary: "Essential morning sightseeing covering Old Dubai, Jumeirah coastline, Palm Jumeirah, and Downtown.",
        highlights: [
          "Air-conditioned guided sightseeing vehicle",
          "Key photo stops at Burj Al Arab & Palm Jumeirah",
          "Old Dubai heritage quarter & Creek views",
        ],
        badge: "Popular",
        image: "/images/opt/dubai-city-tour.webp",
        imageAlt: "Half-day Dubai City Tour showcasing Dubai's iconic skyline and landmarks",
      },
      {
        id: "full-day",
        name: "Dubai Full-Day City Tour",
        priceAED: 99,
        priceBasis: "Indicative starting rate; private or ticket add-ons quoted clearly",
        summary: "An extended full-day Dubai exploration with deeper neighbourhood time and optional landmark entry.",
        highlights: [
          "Comprehensive Old & New Dubai route",
          "Flexible lunch & shopping stop options",
          "Optional Burj Khalifa / Dubai Frame add-ons",
        ],
        image: "/images/opt/dhow-cruise-marina.webp",
        imageAlt: "Dubai Marina waterfront towers and modern landmarks on a full-day city tour",
      },
    ],
    inclusions: [
      "Air-conditioned vehicle with experienced local guide or driver-guide",
      "Curated photo stops across historic and modern Dubai landmarks",
      "Clear written itinerary confirming pickup window and drop-off before payment",
    ],
    exclusions: [
      "Paid attraction entry tickets (e.g. Burj Khalifa, Museum of the Future, Dubai Frame) unless added",
      "Meals, personal expenses, or private vehicle upgrades unless confirmed",
    ],
    itinerary: [
      {
        stage: "Morning",
        title: "Old Dubai & Creek",
        description:
          "Begin in historic Al Fahidi and along Dubai Creek to see the city's maritime roots.",
      },
      {
        stage: "Mid-Morning",
        title: "Jumeirah & Coastal Views",
        description:
          "Pass Jumeirah Mosque and stop near Burj Al Arab for signature beachfront photos.",
      },
      {
        stage: "Midday",
        title: "Palm Jumeirah & Marina",
        description:
          "Drive the Palm crescent past Atlantis and take in the waterfront towers of Dubai Marina.",
      },
      {
        stage: "Afternoon",
        title: "Downtown & Return",
        description:
          "Conclude along Sheikh Zayed Road and Downtown Dubai before returning to your hotel.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/dubai-city-tour.webp",
        alt: "Dubai architectural skyline and landmarks",
        caption: "Modern Dubai skyline",
      },
      {
        src: "/images/opt/dhow-cruise-marina.webp",
        alt: "Dubai Marina waterfront towers",
        caption: "Dubai Marina",
      },
      {
        src: "/images/opt/dubai-helicopter-tour.webp",
        alt: "Aerial view of Dubai coastline",
        caption: "Coastline icons",
      },
    ],
    faqs: [
      {
        question: "Can we book the Dubai City Tour as a private family vehicle?",
        answer:
          "Yes. Share your group size and preferred pace and we will quote a private chauffeur-driven SUV or minivan tailored to your stops.",
      },
      {
        question: "Are attraction tickets like Burj Khalifa included?",
        answer:
          "Standard sightseeing includes exterior photo stops; timed entry tickets for Burj Khalifa, Dubai Frame, or Museum of the Future can be quoted and added on request.",
      },
    ],
    relatedSlugs: [
      "abu-dhabi-city-tour",
      "marina-cruise-dinner",
      "evening-desert-safari",
    ],
  },

  "abu-dhabi-city-tour": {
    slug: "abu-dhabi-city-tour",
    category: "tours",
    categoryLabel: TOURS_CATEGORY_LABEL,
    categoryHref: TOURS_HUB_HREF,
    metaTitle: "Abu Dhabi City Tour from Dubai | Grand Mosque, Heritage & Fossil Dunes",
    metaDescription:
      "Book an Abu Dhabi City Tour from Dubai from AED 119. Visit Sheikh Zayed Grand Mosque, Corniche, Qasr Al Watan area, or add Al Wathba Fossil Dunes.",
    eyebrow: "UAE Capital Day Trip · From Dubai",
    h1: "Abu Dhabi City Tour",
    lead: "Journey south from Dubai to the UAE capital. Experience the architectural serenity of Sheikh Zayed Grand Mosque, the Abu Dhabi Corniche, cultural districts, or the sculpted landscapes of Al Wathba Fossil Dunes.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to book an Abu Dhabi City Tour from Dubai.",
    hero: {
      src: "/images/opt/abu-dhabi-city-tour.webp",
      alt: "Sheikh Zayed Grand Mosque marble domes and courtyard in Abu Dhabi",
    },
    facts: {
      duration: "Full day (approx. 8–10 hours)",
      pickup: "Dubai pickup options confirmed in quote",
      groupSize: "Shared coach or Private vehicle",
      priceDisplay: "From AED 119",
      priceFromAED: 119,
      priceBasis: "Written quote confirms shared vs private basis",
    },
    overview: {
      eyebrow: "Culture & Architecture",
      title: "The Capital's Landmarks in One Considered Day",
      paragraphs: [
        "Less than two hours from Dubai, Abu Dhabi pairs monumental Islamic architecture with waterfront boulevards, world-class museums on Saadiyat Island, and dramatic natural formations in Al Wathba.",
        "Choose our classic Grand City Tour or a private excursion to the Fossil Dunes & Salt Lake — with clear dress-code guidance for the Grand Mosque provided upfront.",
      ],
      pillars: [
        {
          title: "Sheikh Zayed Grand Mosque",
          description:
            "Walk the white-marble courtyards and reflective pools of one of the world's most remarkable mosques.",
        },
        {
          title: "Corniche & Heritage Stops",
          description:
            "Enjoy coastal views past Emirates Palace, Etihad Towers, and Abu Dhabi's heritage districts.",
        },
        {
          title: "Saadiyat & Yas Island",
          description:
            "Optional photo stops or entry upgrades for Louvre Abu Dhabi and Ferrari World on Yas Island.",
        },
        {
          title: "Al Wathba Fossil Dunes Option",
          description:
            "Explore wind-sculpted rock formations and crystalline salt flats on a dedicated private day tour.",
        },
      ],
    },
    packages: [
      {
        id: "grand",
        name: "Abu Dhabi Grand City Tour",
        priceAED: 119,
        priceBasis: "Indicative starting rate; written quote confirms basis",
        summary: "Full-day Abu Dhabi highlights from Dubai including Sheikh Zayed Grand Mosque, Corniche, and cultural stops.",
        highlights: [
          "Sheikh Zayed Grand Mosque visit",
          "Abu Dhabi Corniche & Emirates Palace photo stop",
          "Saadiyat & Yas Island scenic pass",
        ],
        badge: "Popular",
        image: "/images/opt/abu-dhabi-city-tour.webp",
        imageAlt: "Sheikh Zayed Grand Mosque white marble domes on the Abu Dhabi Grand City Tour",
      },
      {
        id: "fossil-dunes",
        name: "Fossil Dunes & Salt Lake Tour",
        priceAED: 620,
        priceBasis: "Private/curated tour rate; written quote confirms vehicle basis",
        summary: "Discover Al Wathba's wind-carved Fossil Dunes Reserve and surreal Long Salt Lake formations.",
        highlights: [
          "Al Wathba Fossil Dunes Reserve exploration",
          "Al Wathba Salt Lake scenic photography stop",
          "Comfortable 4x4 day excursion from Dubai",
        ],
        badge: "Natural Wonder",
        image: "/images/opt/dubai-dunes-sunset-hd.webp",
        imageAlt: "Sculpted desert landscape of Al Wathba Fossil Dunes in Abu Dhabi",
      },
    ],
    inclusions: [
      "Round-trip air-conditioned transport from Dubai per confirmed package",
      "Sheikh Zayed Grand Mosque visit (subject to mosque visiting hours and dress code)",
      "Scenic stops along Abu Dhabi Corniche, cultural islands, or Al Wathba per selected option",
    ],
    exclusions: [
      "Paid attraction entry (Louvre Abu Dhabi, Qasr Al Watan, Ferrari World) unless added",
      "Lunch, refreshments, or private vehicle upgrades unless stated in your written quote",
    ],
    itinerary: [
      {
        stage: "Morning",
        title: "Departure From Dubai",
        description:
          "Travel comfortably down Sheikh Zayed Road into Abu Dhabi emirate.",
      },
      {
        stage: "Mid-Morning",
        title: "Sheikh Zayed Grand Mosque",
        description:
          "Explore the mosque's domes, chandeliers, and tranquil marble courtyards.",
      },
      {
        stage: "Afternoon",
        title: "Corniche, Heritage & Islands",
        description:
          "Enjoy waterfront views, Emirates Palace photo stops, and optional Louvre or Yas Island visits.",
      },
      {
        stage: "Evening",
        title: "Return to Dubai",
        description:
          "Head back to Dubai with drop-off at your hotel.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/abu-dhabi-city-tour.webp",
        alt: "Sheikh Zayed Grand Mosque in Abu Dhabi",
        caption: "Sheikh Zayed Grand Mosque",
      },
      {
        src: "/images/opt/louvre-museum.webp",
        alt: "Louvre Museum Abu Dhabi architectural dome",
        caption: "Saadiyat cultural district",
      },
      {
        src: "/images/opt/ferrari-world.webp",
        alt: "Yas Island attractions in Abu Dhabi",
        caption: "Yas Island",
      },
    ],
    faqs: [
      {
        question: "What is the dress code for Sheikh Zayed Grand Mosque?",
        answer:
          "Modest, loose-fitting attire covering arms and legs is required for all visitors; women must also cover their hair with a headscarf. Our team sends full dress-code tips before departure.",
      },
      {
        question: "Can we add Louvre Abu Dhabi or Ferrari World tickets to our day trip?",
        answer:
          "Yes — let us know when enquiring and we will combine entry tickets with your Abu Dhabi itinerary in one clear quotation.",
      },
    ],
    relatedSlugs: [
      "dubai-city-tour",
      "hatta-dam-tour",
      "fujairah-east-coast-tour",
    ],
  },

  "hatta-dam-tour": {
    slug: "hatta-dam-tour",
    category: "tours",
    categoryLabel: TOURS_CATEGORY_LABEL,
    categoryHref: TOURS_HUB_HREF,
    metaTitle: "Hatta Mountain & Dam Tour from Dubai | Hajar Mountains Day Escape",
    metaDescription:
      "Escape Dubai's skyline for the turquoise waters of Hatta Dam and the Hajar Mountains. Private and curated Hatta day tours from AED 599.",
    eyebrow: "Mountain Escape · Hajar Range",
    h1: "Hatta Mountain & Dam Tour",
    lead: "Trade coastal skyscrapers for rugged Hajar Mountain peaks and the turquoise waters of Hatta Dam. A refreshing full-day escape featuring heritage villages, scenic viewpoints, and optional kayaking.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to enquire about the Hatta Mountain & Dam Tour from Dubai.",
    hero: {
      src: "/images/opt/hatta-tour.webp",
      alt: "Turquoise waters of Hatta Dam surrounded by the Hajar Mountains in Dubai",
    },
    facts: {
      duration: "Approx. 7–8 hours (full day)",
      pickup: "Private 4x4 pickup from Dubai",
      groupSize: "Private vehicle (families & small groups)",
      priceDisplay: "From AED 599",
      priceFromAED: 599,
      priceBasis: "Written quote confirms per vehicle / group size",
    },
    overview: {
      eyebrow: "Turquoise Waters & Peaks",
      title: "Dubai's Scenic Mountain Enclave",
      paragraphs: [
        "Set roughly 90 minutes inland in the Hajar Mountains, Hatta offers crisp mountain air, restored stone heritage villages, honey farms, and the calm emerald-turquoise reservoir of Hatta Dam.",
        "Travel comfortably in a private 4x4 with time to kayak on the dam, walk the historic village, and pause at panoramic ridge viewpoints.",
      ],
      pillars: [
        {
          title: "Hatta Dam & Kayaking",
          description:
            "Take in sweeping views over the mountain reservoir, with optional single or double kayak rentals on site.",
        },
        {
          title: "Hatta Heritage Village",
          description:
            "Explore restored mountain dwellings, watchtowers, and traditional falaj irrigation channels.",
        },
        {
          title: "Hatta Hill Park & Viewpoints",
          description:
            "Pause above the valley for uninterrupted mountain and palm-oasis panoramas.",
        },
        {
          title: "Private 4x4 Comfort",
          description:
            "Travel at your own pace with a dedicated vehicle and driver from your Dubai hotel.",
        },
      ],
    },
    inclusions: [
      "Private air-conditioned 4x4 transport from Dubai to Hatta and return",
      "Visits to Hatta Dam, Hatta Heritage Village, and Hatta Hill Park viewpoints",
      "Bottled drinking water and clear written confirmation before payment",
    ],
    exclusions: [
      "Optional kayaking, pedal boating, or Hatta Wadi Hub adventure activities (paid on site or added on request)",
      "Lunch and personal expenses",
    ],
    itinerary: [
      {
        stage: "Morning",
        title: "Scenic Drive to the Hajar Mountains",
        description:
          "Leave Dubai behind as desert plains transition into dramatic jagged mountain ridges.",
      },
      {
        stage: "Mid-Morning",
        title: "Hatta Heritage Village & Hill Park",
        description:
          "Stroll the restored historic village and enjoy panoramic valley views.",
      },
      {
        stage: "Afternoon",
        title: "Hatta Dam & Optional Kayaking",
        description:
          "Spend unhurried time beside the turquoise reservoir, with optional kayaking or lakeside lunch.",
      },
      {
        stage: "Late Afternoon",
        title: "Return to Dubai",
        description:
          "Relax on the scenic drive back to your Dubai accommodation.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/hatta-tour.webp",
        alt: "Hatta Dam surrounded by Hajar Mountain peaks",
        caption: "Hatta Dam reservoir",
      },
      {
        src: "/images/opt/fujairah-city-tour.webp",
        alt: "UAE East Coast and Hajar Mountain scenery",
        caption: "Hajar Mountain roads",
      },
      {
        src: "/images/opt/morning-desert-safari.webp",
        alt: "Desert plains en route to Hatta",
        caption: "Desert to mountain drive",
      },
    ],
    faqs: [
      {
        question: "Do I need a passport or Oman visa for the Hatta Dam Tour?",
        answer:
          "Hatta is part of the Emirate of Dubai and is accessed directly via the UAE highway (E102/E44). Still, carrying your passport or Emirates ID is always recommended when travelling outside central Dubai.",
      },
      {
        question: "Are kayaks included in the tour price?",
        answer:
          "Kayak and pedal-boat rentals at Hatta Dam are optional and can be arranged on site or scoped in advance on request.",
      },
    ],
    relatedSlugs: [
      "fujairah-east-coast-tour",
      "abu-dhabi-city-tour",
      "morning-desert-safari",
    ],
  },

  "fujairah-east-coast-tour": {
    slug: "fujairah-east-coast-tour",
    category: "tours",
    categoryLabel: TOURS_CATEGORY_LABEL,
    categoryHref: TOURS_HUB_HREF,
    metaTitle: "Fujairah East Coast Tour from Dubai | Indian Ocean & Hajar Mountains",
    metaDescription:
      "Discover the UAE East Coast on a Fujairah day tour from Dubai from AED 630. Al Bidya Mosque, Khor Fakkan, mountain passes, and Indian Ocean beaches.",
    eyebrow: "East Coast Escape · From Dubai",
    h1: "Fujairah East Coast Tour",
    lead: "Cross the Hajar Mountains to the Gulf of Oman. Explore historic Al Bidya Mosque, dramatic coastal cliffs, traditional Friday Market stops, and unhurried Indian Ocean beaches.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to enquire about the Fujairah East Coast Tour from Dubai.",
    hero: {
      src: "/images/opt/fujairah-city-tour.webp",
      alt: "Fujairah East Coast shoreline and Hajar Mountain backdrop in the UAE",
    },
    facts: {
      duration: "Full day (approx. 8–9 hours)",
      pickup: "Private vehicle pickup from Dubai",
      groupSize: "Private tour for couples & families",
      priceDisplay: "From AED 630",
      priceFromAED: 630,
      priceBasis: "Written quote confirms per vehicle / group size",
    },
    overview: {
      eyebrow: "Mountains to Indian Ocean",
      title: "A Quieter, Coastal Side of the UAE",
      paragraphs: [
        "Fujairah is the only emirate lying entirely along the Gulf of Oman, giving it dramatic mountain-meets-sea scenery, cooler breezes, and historic sites far removed from Dubai's bustle.",
        "Your full-day itinerary winds through the Hajar passes with stops at the Friday Market, historic Al Bidya Mosque, Fujairah Fort, and scenic East Coast beaches.",
      ],
      pillars: [
        {
          title: "Al Bidya Mosque",
          description:
            "Visit the UAE's oldest known standing mud-brick mosque, nestled beneath hilltop watchtowers.",
        },
        {
          title: "Fujairah Fort & Heritage",
          description:
            "Explore restored desert-stone fortifications overlooking oasis palms and coastal plains.",
        },
        {
          title: "Khor Fakkan & Beaches",
          description:
            "Enjoy scenic stops along the Gulf of Oman shoreline, with optional beach or swimming time.",
        },
        {
          title: "Mountain Pass Scenery",
          description:
            "Cross the dramatic Hajar Range with a stop at the traditional Masafi Friday Market.",
        },
      ],
    },
    inclusions: [
      "Private air-conditioned round-trip transport from Dubai",
      "Guided stops at Friday Market, Al Bidya Mosque, Fujairah Fort, and East Coast viewpoints",
      "Written quotation confirming timing, pickup, and inclusions before payment",
    ],
    exclusions: [
      "Optional snorkelling, beach resort day-pass, or lunch unless added to your proposal",
    ],
    itinerary: [
      {
        stage: "Morning",
        title: "Hajar Mountain Crossing & Friday Market",
        description:
          "Depart Dubai across the desert into the Hajar passes with a stop at the traditional roadside market.",
      },
      {
        stage: "Midday",
        title: "Fujairah Fort & Al Bidya Mosque",
        description:
          "Explore Fujairah's historic mud-brick mosque and heritage fort.",
      },
      {
        stage: "Afternoon",
        title: "Khor Fakkan & Indian Ocean Coast",
        description:
          "Unwind along the scenic Gulf of Oman waterfront before beginning the mountain drive back.",
      },
      {
        stage: "Evening",
        title: "Return to Dubai",
        description:
          "Arrive back at your Dubai hotel by early evening.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/fujairah-city-tour.webp",
        alt: "Fujairah East Coast bay and mountains",
        caption: "East Coast shoreline",
      },
      {
        src: "/images/opt/hatta-tour.webp",
        alt: "Hajar Mountain views along the UAE East Coast route",
        caption: "Hajar Mountain passes",
      },
      {
        src: "/images/opt/abu-dhabi-city-tour.webp",
        alt: "UAE cultural heritage architecture",
        caption: "Emirati heritage",
      },
    ],
    faqs: [
      {
        question: "Is this tour inside the UAE or does it cross into Oman?",
        answer:
          "This tour stays completely within the UAE along the Fujairah and Khor Fakkan East Coast, so no Oman border visa is required.",
      },
      {
        question: "Can we include swimming or snorkelling at Snoopy Island?",
        answer:
          "Yes — let us know if you would like beach time or optional snorkelling near Snoopy Island so we can pace your itinerary accordingly.",
      },
    ],
    relatedSlugs: [
      "hatta-dam-tour",
      "abu-dhabi-city-tour",
      "dubai-city-tour",
    ],
  },

  "marina-cruise-dinner": {
    slug: "marina-cruise-dinner",
    category: "cruises",
    categoryLabel: TOURS_CATEGORY_LABEL,
    categoryHref: TOURS_HUB_HREF,
    metaTitle: "Dubai Marina Dhow Cruise Dinner | Evening Waterfront Dining",
    metaDescription:
      "Sail past illuminated Dubai Marina towers, Bluewaters Island, and JBR on a Dhow Cruise Dinner from AED 119. Buffet dining, upper-deck views, and evening hospitality.",
    eyebrow: "Waterfront Dining · Dubai Marina",
    h1: "Dubai Marina Dhow Cruise Dinner",
    lead: "Glide beneath the illuminated towers of Dubai Marina, JBR, and Ain Dubai aboard a traditional wooden dhow or glass-enclosed boat — pairing international buffet dining with calm sea breezes.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to book a Dubai Marina Dhow Cruise Dinner.",
    hero: {
      src: "/images/opt/dhow-cruise-marina.webp",
      alt: "Traditional wooden dhow cruising past illuminated Dubai Marina skyscrapers at night",
    },
    facts: {
      duration: "Approx. 2 hours cruising (evening)",
      pickup: "Marina boarding or optional Dubai transfer",
      groupSize: "Couples, families & private charters",
      priceDisplay: "From AED 119",
      priceFromAED: 119,
      priceBasis: "Indicative starting rate per person; confirmed in quote",
    },
    overview: {
      eyebrow: "Evening on the Water",
      title: "Skyline Reflections & Relaxed Open-Deck Dining",
      paragraphs: [
        "Set against one of the world's most dramatic illuminated waterfronts, the Dubai Marina Dhow Cruise offers an effortless evening out for couples, families, and celebratory groups.",
        "Choose between air-conditioned lower-deck panoramic windows or open-air upper-deck seating as you sail past Marina Promenade, JBR, and Bluewaters Island.",
      ],
      pillars: [
        {
          title: "Iconic Marina Route",
          description:
            "Cruise past Dubai Marina Yacht Club, Cayan Tower, JBR beachfront, and views toward Ain Dubai.",
        },
        {
          title: "Upper & Lower Deck Seating",
          description:
            "Enjoy breezy open-air upper decks in cooler months or climate-controlled lower-deck lounges.",
        },
        {
          title: "International Buffet Dinner",
          description:
            "Vegetarian and non-vegetarian dishes, salads, desserts, and soft refreshments served onboard.",
        },
        {
          title: "Optional Private Transfers",
          description:
            "Meet directly at Dubai Marina pier or add convenient hotel pickup and return.",
        },
      ],
    },
    inclusions: [
      "Approx. 2-hour evening cruise through Dubai Marina and lagoon",
      "Welcome drinks, international buffet dinner, and soft refreshments",
      "Access to open-air upper deck and air-conditioned lower deck",
      "Onboard ambient music and live entertainment (subject to UAE regulations)",
    ],
    exclusions: [
      "Hotel pickup and drop-off (available as an optional transfer unless stated)",
      "Premium beverages or private boat charter upgrades",
    ],
    itinerary: [
      {
        stage: "Boarding",
        title: "Welcome Aboard at Dubai Marina",
        description:
          "Arrive at the confirmed Marina pier 30 minutes prior for welcome drinks and seating.",
      },
      {
        stage: "Departure",
        title: "Sail Past Marina Towers",
        description:
          "Glide along the illuminated canal as dinner service opens.",
      },
      {
        stage: "Highlights",
        title: "Bluewaters & JBR Views",
        description:
          "Step onto the upper deck for unobstructed skyline and Ain Dubai photos.",
      },
      {
        stage: "Return",
        title: "Disembarkation",
        description:
          "Return smoothly to Dubai Marina pier after two hours on the water.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/dhow-cruise-marina.webp",
        alt: "Dubai Marina dhow cruise dinner along illuminated waterfront",
        caption: "Illuminated Marina canal",
      },
      {
        src: "/images/opt/dubai-city-tour.webp",
        alt: "Dubai skyline glowing at dusk",
        caption: "Evening skyline",
      },
      {
        src: "/images/opt/hero-romantic-dinner.webp",
        alt: "Warm evening dining atmosphere in Dubai",
        caption: "Unhurried evening dining",
      },
    ],
    faqs: [
      {
        question: "What time does the Dubai Marina Dhow Cruise depart?",
        answer:
          "Most evening dinner cruises board around 8:00 PM and sail from 8:30 PM to 10:30 PM. Exact pier location and boarding time are confirmed in writing.",
      },
      {
        question: "Can we request upper-deck seating?",
        answer:
          "Yes — let our team know your seating preference when enquiring so we can confirm upper-deck availability for your date.",
      },
    ],
    relatedSlugs: [
      "deira-cruise-dinner",
      "dubai-city-tour",
      "romantic-desert-dinner-dubai",
    ],
  },

  "deira-cruise-dinner": {
    slug: "deira-cruise-dinner",
    category: "cruises",
    categoryLabel: TOURS_CATEGORY_LABEL,
    categoryHref: TOURS_HUB_HREF,
    metaTitle: "Deira Creek Dhow Cruise Dinner | Traditional Old Dubai Waterway",
    metaDescription:
      "Enjoy a traditional Deira Creek Dhow Cruise Dinner in Old Dubai from AED 69. Heritage waterway views, buffet dining, and evening hospitality.",
    eyebrow: "Heritage Waterway · Old Dubai",
    h1: "Deira Creek Dhow Cruise Dinner",
    lead: "Sail along historic Dubai Creek aboard a classic wooden dhow. A warm, accessible evening pairing Old Dubai's heritage skyline with buffet dining and traditional hospitality.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to book a Deira Creek Dhow Cruise Dinner in Dubai.",
    hero: {
      src: "/images/opt/dhow-cruise-marina.webp",
      alt: "Traditional wooden dhow illuminated along Dubai's evening waterfront",
    },
    facts: {
      duration: "Approx. 2 hours cruising (evening)",
      pickup: "Creek boarding or optional Dubai transfer",
      groupSize: "Couples, families & groups",
      priceDisplay: "From AED 69",
      priceFromAED: 69,
      priceBasis: "Indicative starting rate per person; confirmed in quote",
    },
    overview: {
      eyebrow: "Old Dubai Charm",
      title: "A Classic Evening Along Historic Dubai Creek",
      paragraphs: [
        "Before the glass towers of the Marina rose, Dubai Creek was the heart of the city's maritime life. Sailing its calm waters at night reveals illuminated souks, heritage wind-towers, and classic wooden trading dhows.",
        "Ideal for families and travellers seeking authentic Old Dubai atmosphere at an approachable starting rate.",
      ],
      pillars: [
        {
          title: "Historic Creek Landmarks",
          description:
            "Pass Al Seef, traditional souk districts, and illuminated Creekside architecture.",
        },
        {
          title: "Traditional Wooden Dhow",
          description:
            "Dine in air-conditioned lower-deck comfort or enjoy open-air upper-deck breezes.",
        },
        {
          title: "Buffet Dinner & Refreshments",
          description:
            "International and Arabian dishes with vegetarian options, desserts, and soft drinks.",
        },
        {
          title: "Approachable Family Value",
          description:
            "Starting from AED 69 per person with clear written confirmation of pier and timing.",
        },
      ],
    },
    inclusions: [
      "Approx. 2-hour traditional wooden dhow cruise along Dubai Creek",
      "Welcome refreshments, buffet dinner, and soft drinks",
      "Lower-deck air-conditioned lounge and open-air upper deck access",
      "Traditional onboard entertainment (subject to UAE regulations)",
    ],
    exclusions: [
      "Hotel pickup and drop-off unless added to your written booking",
    ],
    itinerary: [
      {
        stage: "Boarding",
        title: "Creekside Welcome",
        description:
          "Check in at Deira Creek pier and enjoy welcome refreshments before departure.",
      },
      {
        stage: "Cruising",
        title: "Old Dubai & Al Seef Views",
        description:
          "Drift past heritage districts and glowing waterfront promenades.",
      },
      {
        stage: "Dining",
        title: "Evening Buffet & Shows",
        description:
          "Savour freshly prepared dishes and relaxed onboard entertainment.",
      },
      {
        stage: "Return",
        title: "Pier Arrival",
        description:
          "Disembark smoothly along Deira Creek.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/dhow-cruise-marina.webp",
        alt: "Evening dhow cruise dining in Dubai",
        caption: "Traditional dhow hospitality",
      },
      {
        src: "/images/opt/dubai-city-tour.webp",
        alt: "Dubai skyline and Creek landmarks",
        caption: "Historic & modern views",
      },
      {
        src: "/images/opt/vip-desert-safari.webp",
        alt: "Warm Arabian hospitality in Dubai",
        caption: "Welcoming service",
      },
    ],
    faqs: [
      {
        question: "How does Deira Creek compare to the Dubai Marina Dhow Cruise?",
        answer:
          "Deira Creek offers classic Old Dubai heritage views at a lower starting rate (from AED 69), while Dubai Marina (from AED 119) sails past modern high-rise towers, JBR, and Ain Dubai.",
      },
      {
        question: "Is hotel transfer available?",
        answer:
          "Yes — let us know your Dubai hotel area and we can quote optional shared or private round-trip transfers.",
      },
    ],
    relatedSlugs: [
      "marina-cruise-dinner",
      "dubai-city-tour",
      "evening-desert-safari",
    ],
  },
};

export const UAE_TOURS_CRUISES_HUB = {
  metaTitle: "UAE City Tours & Dhow Cruise Dinners | Private Desert Safari",
  metaDescription:
    "Explore Dubai and Abu Dhabi city tours, Hatta Mountain escapes, Fujairah East Coast trips, and Dubai Marina or Deira Creek Dhow Cruises. From AED 69.",
  eyebrow: "Beyond the Dunes · UAE",
  h1: "UAE City Tours & Dhow Cruises",
  lead: "Pair your desert evening with guided cultural sightseeing, mountain and East Coast escapes, or relaxed waterfront dining aboard a traditional dhow.",
  heroImage: "/images/opt/dubai-city-tour.webp",
  heroAlt: "Dubai skyline and UAE cultural sightseeing",
  faqs: [
    {
      question: "Can we book any city tour as a private family vehicle?",
      answer:
        "Yes. Every Dubai, Abu Dhabi, Hatta, and Fujairah itinerary can be arranged privately with a dedicated vehicle and flexible pacing.",
    },
    {
      question: "Can we combine a city tour with a dhow cruise or desert safari on different days?",
      answer:
        "Yes — share your travel dates in Dubai and our team can prepare a single multi-day written itinerary with coordinated transfers.",
    },
  ],
};
