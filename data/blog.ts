export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  relatedHref: string;
  relatedLabel: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "evening-vs-vip-desert-safari-dubai",
    category: "Desert Planning",
    title: "Evening vs VIP Desert Safari: How to Choose",
    excerpt:
      "Compare standard camp seating, VIP table service, and private 4x4 family safaris so you book the right evening pace for your group.",
    publishedAt: "2026-11-12",
    readTime: "4 min read",
    image: "/images/opt/evening-desert-safari.webp",
    imageAlt: "Golden-hour desert safari across Dubai's Lahbab red dunes",
    relatedHref: "/evening-desert-safari/",
    relatedLabel: "Compare Evening & VIP Safari Packages",
    sections: [
      {
        heading: "What both experiences share",
        paragraphs: [
          "Both our Evening Desert Safari (from AED 99) and VIP Desert Safari (from AED 169) take you into Dubai's Lahbab red dunes at golden hour for 4x4 dune bashing, sandboarding, sunset photography, short camel rides, and evening BBQ dining.",
        ],
      },
      {
        heading: "Where VIP makes a noticeable difference",
        paragraphs: [
          "The primary upgrade happens at the desert camp. Instead of joining buffet queues in shared open seating, VIP guests enjoy reserved lounge seating with table-served starters, BBQ dishes, and refreshments — ideal for couples, older relatives, or travellers who prefer a calmer evening.",
        ],
      },
      {
        heading: "When to step up to a Private 4x4 or Private Desert Dinner",
        paragraphs: [
          "If you are travelling with young children, celebrating an anniversary, or simply want full control over dune-driving intensity and departure time, a Private Family 4x4 Safari (from AED 680) or a secluded Private Desert Dinner offers dedicated privacy from pickup to return.",
        ],
      },
    ],
  },
  {
    slug: "can-am-maverick-x3-vs-raptor-700cc-dubai",
    category: "Off-Road Adventures",
    title: "Can-Am Maverick X3 vs Yamaha Raptor 700CC in Dubai",
    excerpt:
      "Steering wheel or handlebars? Side-by-side roll cage or manual clutch? A straightforward guide to picking the right self-drive machine in Lahbab.",
    publishedAt: "2026-11-04",
    readTime: "4 min read",
    image: "/images/opt/can-am-maverick-x3.webp",
    imageAlt: "Can-Am Maverick X3 desert buggy on Dubai red dunes",
    relatedHref: "/buggy-ride/",
    relatedLabel: "Explore Can-Am & Dune Buggy Rides",
    sections: [
      {
        heading: "Choose the Can-Am Maverick X3 for shared power & comfort",
        paragraphs: [
          "The Can-Am Maverick X3 (from AED 750) drives like a turbocharged desert sports car — steering wheel, automatic transmission, bucket seats, full roll cage, and long-travel suspension. Available in 2- and 4-seater layouts, it lets couples or families share the dunes together.",
        ],
      },
      {
        heading: "Choose the Yamaha Raptor 700CC for purist ATV riding",
        paragraphs: [
          "The Yamaha Raptor 700CC (from AED 440) is an open-air, manual-clutch quad bike built for experienced riders who enjoy shifting gears and leaning into sand crests. First-time ATV riders are better served starting on our automatic 350CC Open-Desert Quad (from AED 140).",
        ],
      },
      {
        heading: "Eligibility & safety before you ride",
        paragraphs: [
          "Driver minimum age and licence rules vary by vehicle and operator. Always confirm eligibility in writing before booking, wear the supplied helmet and goggles, and follow your marshal's convoy spacing across the dunes.",
        ],
      },
    ],
  },
  {
    slug: "one-day-in-abu-dhabi-itinerary",
    category: "UAE Day Trips",
    title: "One Day in Abu Dhabi: Grand Mosque, Louvre & Yas Island",
    excerpt:
      "How to pace a relaxed day trip from Dubai covering Sheikh Zayed Grand Mosque, Saadiyat's museum district, and Yas Island without rushing.",
    publishedAt: "2026-10-22",
    readTime: "5 min read",
    image: "/images/opt/abu-dhabi-city-tour.webp",
    imageAlt: "Sheikh Zayed Grand Mosque marble courtyard in Abu Dhabi",
    relatedHref: "/abu-dhabi-city-tour/",
    relatedLabel: "Explore Abu Dhabi City Tours",
    sections: [
      {
        heading: "Start early at Sheikh Zayed Grand Mosque",
        paragraphs: [
          "Departing Dubai around 8:30 AM lets you reach the Grand Mosque before peak midday coach arrivals. Modest, loose-fitting attire covering arms and legs is required for all visitors, plus a headscarf for women.",
        ],
      },
      {
        heading: "Midday culture at Louvre Abu Dhabi",
        paragraphs: [
          "Saadiyat Island sits 20 minutes from the mosque. Louvre Abu Dhabi (tickets from AED 65) offers shaded waterfront galleries beneath Jean Nouvel's pierced geometric dome — a calm midday break from the afternoon sun.",
        ],
      },
      {
        heading: "Afternoon options: Corniche or Yas Island",
        paragraphs: [
          "Finish with a coastal drive past Emirates Palace and the Corniche, or pair your day with a Yas Island attraction such as Ferrari World or Warner Bros. World before returning to Dubai.",
        ],
      },
    ],
  },
  {
    slug: "hatta-dam-hajar-mountains-guide",
    category: "Mountain Escapes",
    title: "Hatta Dam & Hajar Mountains: Dubai's Top Day Escape",
    excerpt:
      "What to expect on the 90-minute drive from Dubai into the Hajar Mountains — kayaking, heritage villages, best seasons, and what to pack.",
    publishedAt: "2026-10-10",
    readTime: "4 min read",
    image: "/images/opt/hatta-tour.webp",
    imageAlt: "Turquoise waters of Hatta Dam surrounded by the Hajar Mountains",
    relatedHref: "/hatta-dam-tour/",
    relatedLabel: "View Hatta Mountain & Dam Tour",
    sections: [
      {
        heading: "Why Hatta feels a world away from central Dubai",
        paragraphs: [
          "Surrounded by jagged Hajar peaks, Hatta sits at higher elevation with noticeably drier, cooler breezes between October and April. Its emerald-turquoise reservoir against dark mountain rock is one of the UAE's most photogenic contrasts.",
        ],
      },
      {
        heading: "Best way to spend your day",
        paragraphs: [
          "Begin at Hatta Heritage Village to walk restored stone dwellings and watchtowers, pause at Hatta Hill Park for valley views, and spend the afternoon paddling a kayak or pedal boat across Hatta Dam.",
        ],
      },
    ],
  },
  {
    slug: "dubai-helicopter-vs-hot-air-balloon",
    category: "Aerial Experiences",
    title: "Dubai Helicopter Flight vs Sunrise Hot Air Balloon",
    excerpt:
      "City coastline landmarks at speed or silent sunrise floating over desert dunes? Compare timing, pricing, and atmosphere before deciding.",
    publishedAt: "2026-09-28",
    readTime: "4 min read",
    image: "/images/opt/hot-air-balloon.webp",
    imageAlt: "Hot air balloon rising over Dubai's desert dunes at sunrise",
    relatedHref: "/hot-air-balloon-dubai/",
    relatedLabel: "Explore Sunrise Hot Air Balloon",
    sections: [
      {
        heading: "Hot Air Balloon: serene desert dawn",
        paragraphs: [
          "A Sunrise Hot Air Balloon flight (from AED 980) requires an early pre-dawn pickup, rewarding you with complete silence above rolling red dunes as the sun rises over the Hajar horizon.",
        ],
      },
      {
        heading: "Helicopter Skyline Tour: iconic coastal landmarks",
        paragraphs: [
          "A Dubai Helicopter Tour (from AED 660) runs throughout the day in 12 to 30-minute routes over Palm Jumeirah, Burj Al Arab, Atlantis, and Downtown Dubai — ideal if you want architectural aerial views without an early wake-up.",
        ],
      },
    ],
  },
  {
    slug: "yas-island-theme-parks-guide",
    category: "Theme Parks",
    title: "Yas Island Guide: Ferrari World & Warner Bros. World",
    excerpt:
      "Planning a family or thrill-seeker day on Abu Dhabi's Yas Island — indoor comfort, ride highlights, and bundling private Dubai transfers.",
    publishedAt: "2026-09-14",
    readTime: "4 min read",
    image: "/images/opt/ferrari-world.webp",
    imageAlt: "Ferrari World Abu Dhabi on Yas Island",
    relatedHref: "/tickets/",
    relatedLabel: "Browse UAE Theme Park Tickets",
    sections: [
      {
        heading: "Indoor year-round comfort",
        paragraphs: [
          "Both Ferrari World Abu Dhabi (from AED 325) and Warner Bros. World Abu Dhabi (from AED 325) are predominantly indoor, fully air-conditioned parks — making them effortless year-round choices even during warmer UAE months.",
        ],
      },
      {
        heading: "Matching the park to your group",
        paragraphs: [
          "Thrill seekers and motorsport fans gravitate toward Ferrari World's Formula Rossa and Flying Aces, while families with younger children love Warner Bros. World's six themed lands and character zones. Yas Waterworld (from AED 275) adds open-air water slides right next door.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
