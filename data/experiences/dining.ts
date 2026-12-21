import type { ExperienceData } from "./types";

const DINING_HUB_HREF = "/luxury-desert-dining-dubai/";
const DINING_CATEGORY_LABEL = "Luxury Desert Dining";

export const DINING_EXPERIENCES: Record<string, ExperienceData> = {
  "private-desert-dinner-dubai": {
    slug: "private-desert-dinner-dubai",
    category: "dining",
    categoryLabel: DINING_CATEGORY_LABEL,
    categoryHref: DINING_HUB_HREF,
    metaTitle: "Private Desert Dinner Dubai | Bespoke Dining Under the Stars",
    metaDescription:
      "Plan a private desert dinner in Dubai with a tailored setting, menu preferences, and optional styling. Enquire for availability and a written quotation.",
    eyebrow: "Private Dining · Dubai",
    h1: "Private Desert Dinner",
    lead: "Your own table beneath the Dubai desert sky. From secluded dune locations and menu direction to lantern lighting and private service, every detail is shaped around your evening.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to plan a Private Desert Dinner in Dubai.",
    hero: {
      src: "/images/opt/hero-private-dinner.webp",
      alt: "Private desert dinner table styled with lanterns among Dubai's dunes",
    },
    facts: {
      duration: "Evening (approx. 3–5 hours)",
      pickup: "Optional private 4x4 transfer",
      groupSize: "Couples, families & private groups",
      priceDisplay: "Tailored written quotation",
    },
    overview: {
      eyebrow: "A Table Set Apart",
      title: "Designed Around Your Occasion",
      paragraphs: [
        "Every private desert dinner begins with your date, guest count, and priorities. Whether you envision an unhurried dinner for two or an intimate family gathering, we confirm venue privacy and dining options against your chosen date.",
        "Your written proposal brings together the setting, menu style, table décor, and practical logistics so you can review everything clearly before confirming.",
      ],
      pillars: [
        {
          title: "A Setting With Privacy",
          description:
            "Discuss the exact level of seclusion and dune atmosphere you prefer; final location and layout are confirmed against date-specific venue availability.",
        },
        {
          title: "Menu Tailored to Your Guests",
          description:
            "Share dietary requirements, cuisine direction, and whether you picture plated courses, shared dishes, or freshly grilled BBQ service.",
        },
        {
          title: "Table & Evening Atmosphere",
          description:
            "Select a calm direction for table linens, lanterns, florals, or milestone touches, confirmed with venue and supplier availability.",
        },
        {
          title: "Considered Guest Logistics",
          description:
            "Coordinate arrival timings, private transfers, and special requests with a written breakdown of what is included and optional.",
        },
      ],
    },
    inclusions: [
      "Dedicated private desert table setup arranged for your group",
      "Curated dinner menu aligned with your dietary and service preferences",
      "Lantern-lit desert ambiance and table styling per your confirmed proposal",
      "Written quotation detailing exact inclusions, timing, and price basis before payment",
    ],
    exclusions: [
      "Private 4x4 hotel pickup and drop-off (available as an optional transfer unless stated)",
      "Bespoke floral installations, photography, or live musicians (quoted separately)",
      "Alcoholic beverages or venue-specific permits unless explicitly included in your proposal",
    ],
    itinerary: [
      {
        stage: "Step One",
        title: "Share your brief",
        description:
          "Tell us your preferred date, guest count, occasion, and the level of privacy you have in mind.",
      },
      {
        stage: "Step Two",
        title: "Review your proposal",
        description:
          "Receive venue availability, menu direction, styling options, and a transparent written quote.",
      },
      {
        stage: "Step Three",
        title: "Confirm arrangements",
        description:
          "Approve final timings, dietary notes, and optional transfers before making payment.",
      },
      {
        stage: "Step Four",
        title: "Arrive at golden hour",
        description:
          "Settle into your prepared table as dusk falls across the Dubai desert.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/hero-private-dinner.webp",
        alt: "Private desert dinner table prepared for evening guests in Dubai",
        caption: "A table set apart",
      },
      {
        src: "/images/opt/vip-desert-safari.webp",
        alt: "Luxury private desert hospitality lounge at golden hour",
        caption: "Golden-hour arrival",
      },
      {
        src: "/images/opt/overnight-desert-safari.webp",
        alt: "Desert dining atmosphere glowing beneath the night sky",
        caption: "Evening under the stars",
      },
    ],
    faqs: [
      {
        question: "How private is a Private Desert Dinner?",
        answer:
          "Privacy depends on the chosen desert venue and setup. Let us know whether you want a secluded table set away from other guests or an exclusive camp, and we will confirm available options before booking.",
      },
      {
        question: "Can we customise the menu and dietary options?",
        answer:
          "Yes. Share cuisine preferences, vegetarian or halal notes, allergies, and preferred service style. The confirmed menu is listed in writing in your proposal.",
      },
      {
        question: "Is hotel pickup included?",
        answer:
          "Transfer arrangements depend on your selected package and Dubai location. Your written quote will clearly state whether private 4x4 pickup is included or optional.",
      },
    ],
    relatedSlugs: [
      "romantic-desert-dinner-dubai",
      "vip-desert-camp-dining-dubai",
      "stargazing-desert-dinner-dubai",
    ],
  },

  "romantic-desert-dinner-dubai": {
    slug: "romantic-desert-dinner-dubai",
    category: "dining",
    categoryLabel: DINING_CATEGORY_LABEL,
    categoryHref: DINING_HUB_HREF,
    metaTitle: "Romantic Desert Dinner Dubai | Intimate Dining for Two",
    metaDescription:
      "Plan a romantic desert dinner for two in Dubai with candlelit styling, a secluded desert table, and tailored dining. Request availability and a quotation.",
    eyebrow: "Romantic Dining · For Two",
    h1: "Romantic Desert Dinner",
    lead: "Just the two of you in the quiet of the dunes. An unhurried candlelit table, soft evening light, and thoughtful touches prepared for anniversaries, honeymoons, and meaningful nights together.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to plan a Romantic Desert Dinner for two in Dubai.",
    hero: {
      src: "/images/opt/hero-romantic-dinner.webp",
      alt: "Romantic candlelit desert dinner for two in Dubai",
    },
    facts: {
      duration: "Evening (approx. 3–4 hours)",
      pickup: "Optional private 4x4 transfer",
      groupSize: "Designed for 2 guests",
      priceDisplay: "Tailored written quotation",
    },
    overview: {
      eyebrow: "Just the Two of You",
      title: "An Intimate Evening Beyond City Dining",
      paragraphs: [
        "When an anniversary, honeymoon, or quiet celebration calls for stillness, the Dubai desert offers a backdrop no indoor restaurant can replicate.",
        "We coordinate the table privacy, candlelight, dining menu, and any personal gestures in advance so your evening feels effortless from arrival to return.",
      ],
      pillars: [
        {
          title: "Secluded Table for Two",
          description:
            "Positioned for quiet conversation and uninterrupted desert views, subject to venue availability on your date.",
        },
        {
          title: "Candlelit Styling & Florals",
          description:
            "Soft lanterns, warm textiles, and optional floral arrangements shaped to your aesthetic.",
        },
        {
          title: "Unhurried Dining Pacing",
          description:
            "Tailored course timing and menu choices confirmed in writing to match your dietary preferences.",
        },
        {
          title: "Personalised Finishing Touches",
          description:
            "Ask about celebration cakes, acoustic ambience, or discreet photography as optional additions.",
        },
      ],
    },
    inclusions: [
      "Intimate candlelit table setting arranged exclusively for two",
      "Curated romantic dinner menu aligned with your preferences",
      "Dedicated evening hospitality and pacing",
      "Written quotation confirming every inclusion and transfer detail before payment",
    ],
    exclusions: [
      "Private 4x4 hotel pickup and return (available as an optional transfer unless stated)",
      "Custom floral arches, live music, or photography (quoted separately on request)",
    ],
    itinerary: [
      {
        stage: "Step One",
        title: "Share your occasion",
        description:
          "Tell us your preferred date, whether it is an anniversary or surprise, and any must-have touches.",
      },
      {
        stage: "Step Two",
        title: "Tailor the setting",
        description:
          "Review styling direction, menu preferences, and optional private transfers in your proposal.",
      },
      {
        stage: "Step Three",
        title: "Confirm in writing",
        description:
          "Approve your tailored quotation with transparent pricing and clear timing.",
      },
      {
        stage: "Step Four",
        title: "Dine beneath the stars",
        description:
          "Arrive at dusk to a prepared table and enjoy a quiet evening in the dunes.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/hero-romantic-dinner.webp",
        alt: "Romantic dinner for two beneath the Dubai desert sky",
        caption: "Candlelit stillness",
      },
      {
        src: "/images/opt/overnight-desert-safari.webp",
        alt: "Quiet desert evening under the stars",
        caption: "After dusk",
      },
      {
        src: "/images/opt/private-desert-safari.webp",
        alt: "Secluded dunes for a private couple experience",
        caption: "Uninterrupted horizon",
      },
    ],
    faqs: [
      {
        question: "Can this be arranged as a surprise for my partner?",
        answer:
          "Yes. Let our planning team know it is a surprise and we will coordinate communication, arrival timing, and any special touches discreetly.",
      },
      {
        question: "Can we add flowers, a cake, or photography?",
        answer:
          "Optional florals, celebration cakes, and photography can be requested and will be quoted clearly in writing based on availability for your date.",
      },
      {
        question: "What time does a romantic desert dinner usually begin?",
        answer:
          "Most couples arrive shortly before sunset so they can enjoy golden hour across the dunes before dinner begins. Exact timing is confirmed in your proposal.",
      },
    ],
    relatedSlugs: [
      "desert-proposal-dinner-dubai",
      "private-desert-dinner-dubai",
      "stargazing-desert-dinner-dubai",
    ],
  },

  "desert-proposal-dinner-dubai": {
    slug: "desert-proposal-dinner-dubai",
    category: "dining",
    categoryLabel: DINING_CATEGORY_LABEL,
    categoryHref: DINING_HUB_HREF,
    metaTitle: "Desert Proposal Dinner Dubai | Private Proposal Setup & Dining",
    metaDescription:
      "Plan a private desert proposal in Dubai with romantic styling, discreet coordination, dinner under the stars, and optional photography.",
    eyebrow: "Proposal Experience · Dubai",
    h1: "Desert Proposal Dinner",
    lead: "A question worth asking in an unforgettable setting. We coordinate the reveal, discreet timing, candlelit dinner afterwards, and optional photography so every detail unfolds smoothly.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to plan a confidential Desert Proposal Dinner in Dubai.",
    hero: {
      src: "/images/opt/private-desert-safari.webp",
      alt: "Secluded Dubai desert dunes prepared for a private marriage proposal",
    },
    facts: {
      duration: "Evening (approx. 3–5 hours)",
      pickup: "Optional private 4x4 transfer",
      groupSize: "For 2 (or intimate family after)",
      priceDisplay: "Tailored written quotation",
    },
    overview: {
      eyebrow: "A Moment to Remember",
      title: "Discreetly Coordinated, Personally Styled",
      paragraphs: [
        "Planning a proposal in another city — or keeping it a secret right up to the desert reveal — requires calm, reliable coordination. Our Dubai team works confidentially with you from the first message.",
        "From sunset arrival cues and floral or candle pathways to the private celebration dinner immediately following, every element is confirmed in writing before the day.",
      ],
      pillars: [
        {
          title: "Plan the Proposal Moment",
          description:
            "Agree where and how you want to ask the question, including arrival cues and discreet on-site coordination.",
        },
        {
          title: "A Memorable Reveal",
          description:
            "Discuss candles, florals, or personalised signage; exact installations depend on venue rules and supplier confirmation.",
        },
        {
          title: "Private Celebration Dinner",
          description:
            "Transition seamlessly from the proposal into an unhurried dinner tailored to your menu and dietary preferences.",
        },
        {
          title: "Optional Photography",
          description:
            "Request discreet photography coverage to capture the moment; deliverables and timing are confirmed in your written quote.",
        },
      ],
    },
    inclusions: [
      "Confidential pre-event planning and arrival timing coordination",
      "Private desert proposal area and romantic dinner table for two",
      "Tailored dinner menu aligned with your preferences",
      "Written proposal listing every styling element, timing, and cost before payment",
    ],
    exclusions: [
      "Photography or videography coverage (optional add-on, confirmed in writing)",
      "Bespoke floral arches, neon/marquee letters, or live musicians (quoted separately)",
      "Private 4x4 hotel transfers unless included in your confirmed proposal",
    ],
    itinerary: [
      {
        stage: "Step One",
        title: "Keep the plan confidential",
        description:
          "Share your date, proposal vision, and preferred communication channel so the surprise stays protected.",
      },
      {
        stage: "Step Two",
        title: "Approve the reveal & dinner",
        description:
          "Review styling concepts, menu choices, and optional photography in one written proposal.",
      },
      {
        stage: "Step Three",
        title: "Finalise sunset cues",
        description:
          "Confirm exact arrival timing and subtle on-site signals with your coordinator.",
      },
      {
        stage: "Step Four",
        title: "Ask the question & celebrate",
        description:
          "Enjoy the reveal at golden hour, followed by a private dinner beneath the desert stars.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/hero-romantic-dinner.webp",
        alt: "Candlelit desert dinner table set for a proposal celebration",
        caption: "Dinner after the moment",
      },
      {
        src: "/images/opt/private-desert-safari.webp",
        alt: "Private Dubai desert setting prepared at golden hour",
        caption: "The desert backdrop",
      },
      {
        src: "/images/opt/overnight-desert-safari.webp",
        alt: "Serene desert evening under open skies",
        caption: "An evening to keep",
      },
    ],
    faqs: [
      {
        question: "How do you keep the proposal a surprise?",
        answer:
          "We communicate strictly through your preferred channel and agree on a natural arrival story (such as a scenic sunset desert dinner) so your partner suspects nothing until the reveal.",
      },
      {
        question: "Can you arrange a photographer to capture the moment?",
        answer:
          "Yes, photography can be requested as an optional addition. Availability, coverage hours, and deliverables are confirmed in your written quote.",
      },
      {
        question: "How far in advance should I book a desert proposal?",
        answer:
          "Earlier enquiries give you the widest choice of venues, florists, and sunset dates — especially from October to April — though we also review short-notice requests when available.",
      },
    ],
    relatedSlugs: [
      "romantic-desert-dinner-dubai",
      "private-desert-dinner-dubai",
      "birthday-anniversary-desert-dinner-dubai",
    ],
  },

  "desert-bbq-dinner-dubai": {
    slug: "desert-bbq-dinner-dubai",
    category: "dining",
    categoryLabel: DINING_CATEGORY_LABEL,
    categoryHref: DINING_HUB_HREF,
    metaTitle: "Desert BBQ Dinner Dubai | Open-Air Dining & Private Groups",
    metaDescription:
      "Arrange a private open-air BBQ dinner in the Dubai desert for couples, families, or groups. Explore dining formats and request a tailored quote.",
    eyebrow: "Desert BBQ · UAE",
    h1: "Desert BBQ Dinner",
    lead: "Gather around the table in the open desert air. Freshly grilled dining, warm Arabian hospitality, and a relaxed setting shaped around your family, friends, or private group.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to enquire about a Desert BBQ Dinner in Dubai.",
    hero: {
      src: "/images/opt/evening-desert-safari.webp",
      alt: "Golden-hour Dubai desert landscape prepared for an open-air BBQ dinner",
    },
    facts: {
      duration: "Evening (approx. 3–5 hours)",
      pickup: "Optional private or group transfer",
      groupSize: "Couples, families & private groups",
      priceDisplay: "Tailored written quotation",
    },
    overview: {
      eyebrow: "Fresh From the Grill",
      title: "Relaxed Open-Air Dining for Your Group",
      paragraphs: [
        "Bring friends, family, or colleagues together for an unhurried evening around the grill in Dubai's dunes. Whether you prefer a low majlis lounge or structured private tables, the setup adapts to your group.",
        "Every menu, dietary note, and optional entertainment addition is confirmed clearly in your written quotation before you book.",
      ],
      pillars: [
        {
          title: "BBQ & Menu Direction",
          description:
            "Discuss grilled selections, vegetarian options, children's preferences, and service style — all confirmed in writing.",
        },
        {
          title: "Seating Suited to Your Group",
          description:
            "Choose between a relaxed desert lounge atmosphere or a structured private dining layout based on your guest count.",
        },
        {
          title: "Optional Activities & Shows",
          description:
            "Ask about adding sunset dune drives, camel rides, or live cultural performances subject to venue rules and availability.",
        },
        {
          title: "Comfort & Practicalities",
          description:
            "We advise on arrival timing, desert access, seasonal temperatures, and any guests needing easy access.",
        },
      ],
    },
    inclusions: [
      "Private or reserved open-air desert dining layout for your group",
      "Freshly prepared BBQ dinner menu aligned with your dietary preferences",
      "Soft refreshments and evening table hospitality",
      "Clear written quotation detailing all confirmed inclusions and price basis",
    ],
    exclusions: [
      "Hotel pickup and drop-off (available as an optional transfer unless confirmed)",
      "Dune bashing, quad biking, or live entertainment (optional add-ons quoted separately)",
    ],
    itinerary: [
      {
        stage: "Step One",
        title: "Share your group size",
        description:
          "Tell us your date, guest count, occasion, and any children or dietary preferences.",
      },
      {
        stage: "Step Two",
        title: "Select your BBQ format",
        description:
          "Review proposed menu selections, seating layout, and any optional extras in writing.",
      },
      {
        stage: "Step Three",
        title: "Confirm & coordinate",
        description:
          "Approve final guest count, arrival timing, and transfers before payment.",
      },
      {
        stage: "Step Four",
        title: "Gather in the dunes",
        description:
          "Enjoy an open-air desert evening with freshly grilled dishes under the night sky.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/evening-desert-safari.webp",
        alt: "Dubai desert dunes glowing at sunset before dinner",
        caption: "Open-air desert setting",
      },
      {
        src: "/images/opt/vip-desert-safari.webp",
        alt: "Private desert dining lounge prepared for an evening BBQ",
        caption: "Group hospitality",
      },
      {
        src: "/images/opt/hero-vip-camp.webp",
        alt: "Desert camp seating arranged for evening dining",
        caption: "Gather under the sky",
      },
    ],
    faqs: [
      {
        question: "Can vegetarian, vegan, or halal preferences be accommodated?",
        answer:
          "Yes. Share all dietary requirements when requesting your proposal so the confirmed menu reflects your group's needs.",
      },
      {
        question: "Is a Desert BBQ Dinner suitable for families with children?",
        answer:
          "Yes. Let us know the ages of children in your group so we can advise on comfortable access, timing, and seating.",
      },
      {
        question: "Can we combine the BBQ dinner with a sunset desert safari?",
        answer:
          "Yes — let us know if you would like a guided dune drive or camel ride beforehand and we will include it in your written quotation.",
      },
    ],
    relatedSlugs: [
      "vip-desert-camp-dining-dubai",
      "private-desert-dinner-dubai",
      "evening-desert-safari",
    ],
  },

  "stargazing-desert-dinner-dubai": {
    slug: "stargazing-desert-dinner-dubai",
    category: "dining",
    categoryLabel: DINING_CATEGORY_LABEL,
    categoryHref: DINING_HUB_HREF,
    metaTitle: "Stargazing Desert Dinner Dubai | Dinner Under the Stars",
    metaDescription:
      "Plan a stargazing desert dinner in Dubai with a quieter evening setting, private dining options, and optional guided sky-viewing arrangements.",
    eyebrow: "Stargazing · Dubai Desert",
    h1: "Stargazing Desert Dinner",
    lead: "A slower kind of evening under a wider sky. Pair private desert dining with unhurried time beneath the stars and optional astronomy-led viewing away from city glare.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to enquire about a Stargazing Desert Dinner in Dubai.",
    hero: {
      src: "/images/opt/overnight-desert-safari.webp",
      alt: "Quiet Dubai desert camp beneath a clear star-filled night sky",
    },
    facts: {
      duration: "Evening (approx. 3–5 hours)",
      pickup: "Optional private 4x4 transfer",
      groupSize: "Couples, families & small groups",
      priceDisplay: "Tailored written quotation",
    },
    overview: {
      eyebrow: "Dinner Beneath the Stars",
      title: "Stillness, Dining & Open Skies",
      paragraphs: [
        "Step away from Dubai's illuminated skyline into a calmer desert evening where conversation, warm lighting, and the night sky take centre stage.",
        "Depending on your chosen date and venue, you can ask about darker viewing areas or optional telescope and guide sessions alongside your private dinner.",
      ],
      pillars: [
        {
          title: "Thoughtful Location Choice",
          description:
            "Discuss locations and timings suited to evening sky viewing; darkness and access vary by venue and date.",
        },
        {
          title: "Dinner Under the Night Sky",
          description:
            "Arrange a private dining layout and menu before or after your stargazing session, confirmed in writing.",
        },
        {
          title: "Optional Guided Astronomy",
          description:
            "Enquire whether a telescope or astronomy guide is available for your date — always confirmed explicitly in your quote.",
        },
        {
          title: "Outdoor Comfort Notes",
          description:
            "Evening temperatures, wind, and moon phase shape sky visibility; our team shares practical tips for your chosen night.",
        },
      ],
    },
    inclusions: [
      "Private desert evening setting selected for a calmer open-sky atmosphere",
      "Tailored dinner setup and menu confirmed in your written proposal",
      "Practical pre-arrival guidance on seasonal evening temperatures and timing",
    ],
    exclusions: [
      "Guided astronomy sessions or telescope setups (optional; must be confirmed in writing)",
      "Private 4x4 transfers unless explicitly included in your quotation",
      "Weather or cloud-cover guarantees (natural sky visibility varies by date)",
    ],
    itinerary: [
      {
        stage: "Step One",
        title: "Share your ideal evening",
        description:
          "Tell us your preferred date, guest count, and whether dining or sky viewing is your main priority.",
      },
      {
        stage: "Step Two",
        title: "Check options & conditions",
        description:
          "We confirm suitable venues, dining styles, and whether guided telescope viewing is available.",
      },
      {
        stage: "Step Three",
        title: "Approve your proposal",
        description:
          "Review clear inclusions, timings, and optional transfers before confirming.",
      },
      {
        stage: "Step Four",
        title: "Unwind beneath the stars",
        description:
          "Dine in the stillness of the dunes and enjoy an unhurried evening under the open sky.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/overnight-desert-safari.webp",
        alt: "Desert camp set beneath Dubai's night sky",
        caption: "Under open skies",
      },
      {
        src: "/images/opt/hero-private-dinner.webp",
        alt: "Lantern-lit desert dinner table at night",
        caption: "Warm lantern light",
      },
      {
        src: "/images/opt/private-desert-safari.webp",
        alt: "Quiet desert horizon at twilight",
        caption: "Dusk to nightfall",
      },
    ],
    faqs: [
      {
        question: "Is a telescope or astronomy guide included automatically?",
        answer:
          "No — guided astronomy or telescope setups are optional and subject to availability. If requested, they will be listed explicitly in your written proposal.",
      },
      {
        question: "What should we wear for a desert stargazing dinner?",
        answer:
          "Between November and March, desert evenings can become noticeably cool after sunset. Bringing a light jacket or wrap is recommended.",
      },
      {
        question: "Does moonlight affect stargazing?",
        answer:
          "Yes, moon phase and cloud cover naturally influence star visibility. Our team can advise on timing and expectations for your chosen date.",
      },
    ],
    relatedSlugs: [
      "private-desert-dinner-dubai",
      "romantic-desert-dinner-dubai",
      "overnight-desert-safari",
    ],
  },

  "vip-desert-camp-dining-dubai": {
    slug: "vip-desert-camp-dining-dubai",
    category: "dining",
    categoryLabel: DINING_CATEGORY_LABEL,
    categoryHref: DINING_HUB_HREF,
    metaTitle: "VIP Desert Camp Dubai | Private Camp Dining & Hospitality",
    metaDescription:
      "Explore VIP desert camp dining in Dubai with private hospitality, curated dining, lounge seating, and optional entertainment for groups and families.",
    eyebrow: "VIP Hospitality · UAE",
    h1: "VIP Desert Camp Dining",
    lead: "A private camp and a more considered evening. Bring dining, lounge comfort, and dedicated hospitality together for family gatherings, executive hosting, and milestone occasions.",
    whatsappMessage:
      "Hello Private Desert Safari, I would like to enquire about VIP Desert Camp Dining in Dubai.",
    hero: {
      src: "/images/opt/hero-vip-camp.webp",
      alt: "VIP private desert camp styled with lounge seating and warm evening lighting in Dubai",
    },
    facts: {
      duration: "Evening (approx. 4–6 hours)",
      pickup: "Optional private 4x4 fleet",
      groupSize: "Families, VIPs & private groups",
      priceDisplay: "Tailored written quotation",
    },
    overview: {
      eyebrow: "A Camp of Your Own",
      title: "Elevated Camp Comfort & Dedicated Hosting",
      paragraphs: [
        "When you want the warmth of an Arabian desert camp without the crowds, a VIP desert camp setup offers space, privacy, and attentive table service tailored to your group.",
        "Discuss your guest count, exclusivity level, menu direction, and optional cultural entertainment so we can prepare one clear written camp proposal.",
      ],
      pillars: [
        {
          title: "Private Camp Arrangements",
          description:
            "Share your group size and desired exclusivity; we check which camp layouts and privacy tiers are available for your date.",
        },
        {
          title: "Curated Dining & Service",
          description:
            "Choose between elevated BBQ, plated service, or Arabian-inspired sharing menus, all confirmed in writing.",
        },
        {
          title: "Space for Your Occasion",
          description:
            "Arrange comfortable lounge areas, celebration styling, or space for speeches and group moments.",
        },
        {
          title: "Optional Activities & Shows",
          description:
            "Ask about sunset desert drives, falconry, or live cultural entertainment — subject to venue permissions and separate pricing.",
        },
      ],
    },
    inclusions: [
      "VIP or exclusive desert camp seating and lounge environment per your proposal",
      "Curated BBQ or tailored dining menu with attentive camp hospitality",
      "Soft refreshments and evening ambient lighting",
      "Transparent written proposal detailing layout, inclusions, and cost breakdown",
    ],
    exclusions: [
      "Private 4x4 transfers or group coaches (available on request)",
      "Live entertainment, AV/staging, or bespoke event florals (quoted separately)",
    ],
    itinerary: [
      {
        stage: "Step One",
        title: "Outline your gathering",
        description:
          "Share your date, guest count, occasion, preferred camp style, and any hosting priorities.",
      },
      {
        stage: "Step Two",
        title: "Review the camp proposal",
        description:
          "Examine suggested layout, dining service, optional activities, and a clear cost breakdown.",
      },
      {
        stage: "Step Three",
        title: "Finalise guest logistics",
        description:
          "Confirm dietary lists, arrival timings, and fleet transfers in advance.",
      },
      {
        stage: "Step Four",
        title: "Host in the dunes",
        description:
          "Welcome your guests to a prepared desert camp with seamless evening service.",
      },
    ],
    gallery: [
      {
        src: "/images/opt/hero-vip-camp.webp",
        alt: "VIP desert camp prepared for private evening hospitality",
        caption: "Private camp atmosphere",
      },
      {
        src: "/images/opt/vip-desert-safari.webp",
        alt: "Luxury desert camp seating surrounded by dunes",
        caption: "Lounge comfort",
      },
      {
        src: "/images/opt/about-event-setup.webp",
        alt: "Tailored desert hospitality setup for groups",
        caption: "Dedicated hosting",
      },
    ],
    faqs: [
      {
        question: "Can we book an entire desert camp exclusively for our group?",
        answer:
          "Exclusive camp buyouts are possible depending on guest count, date, and venue availability. Share your estimated attendance and we will present suitable camp options.",
      },
      {
        question: "What dining formats are available at a VIP camp?",
        answer:
          "Options range from elevated live-grill BBQ to multi-course plated or sharing menus, tailored to dietary needs and confirmed in your quotation.",
      },
      {
        question: "Can you coordinate 4x4 pickups for a larger family or corporate group?",
        answer:
          "Yes. Let us know your pickup locations in Dubai and we can include coordinated 4x4 vehicles or private group transfers in your proposal.",
      },
    ],
    relatedSlugs: [
      "private-desert-dinner-dubai",
      "desert-bbq-dinner-dubai",
      "corporate-desert-events-dubai",
    ],
  },
};

export const DINING_SLUGS = Object.keys(DINING_EXPERIENCES);

export const LUXURY_DINING_HUB = {
  metaTitle: "Luxury Desert Dining in Dubai | Private Desert Safari",
  metaDescription:
    "Explore luxury desert dining in Dubai: private dinners, romantic tables for two, proposal setups, VIP camps, desert BBQ, and stargazing evenings.",
  eyebrow: "Luxury Desert Dining · Dubai",
  h1: "Luxury Desert Dining in Dubai",
  lead: "Secluded tables, candlelit dunes, and private desert camps — thoughtfully arranged around your occasion, menu preferences, and guest count.",
  heroImage: "/images/opt/hero-private-dinner.webp",
  heroAlt: "Luxury private desert dining setup in Dubai at dusk",
  personalisationPoints: [
    "Private or intimate dune arrangements matched to your desired seclusion",
    "Menu direction and dietary preferences confirmed in writing",
    "Thoughtful lighting, florals, and celebration styling requests",
    "Flexible guest-count planning from couples to private groups",
    "Optional private 4x4 transfer arrangements from Dubai hotels",
    "Clear written quotations before you commit",
  ],
  processSteps: [
    {
      stage: "Step One",
      title: "Share your occasion",
      description:
        "Tell us your preferred date, guest count, and the style of desert dining evening you have in mind.",
    },
    {
      stage: "Step Two",
      title: "Discuss the details",
      description:
        "We review suitable venues, menu preferences, celebration touches, and optional transfers.",
    },
    {
      stage: "Step Three",
      title: "Review your written proposal",
      description:
        "Receive clear inclusions, price basis, and timing in writing before making payment.",
    },
    {
      stage: "Step Four",
      title: "Enjoy your evening",
      description:
        "Arrive at golden hour to a setting prepared exclusively around your plans.",
    },
  ],
  faqs: [
    {
      question: "How do I choose between a Private Dinner, Romantic Dinner, and VIP Camp?",
      answer:
        "Romantic Dinners are tailored specifically for couples; Private Desert Dinners work beautifully for couples, families, or small groups seeking a secluded table; and VIP Desert Camps suit larger families or groups wanting lounge space and expanded hosting.",
    },
    {
      question: "Are all luxury desert dining experiences quoted individually?",
      answer:
        "Yes. Because privacy level, venue, menu, décor, and transfers vary by occasion and group size, we prepare a transparent written quotation confirming every inclusion before payment.",
    },
    {
      question: "How far in advance should we enquire?",
      answer:
        "We recommend enquiring at least a few days ahead — and 1–3 weeks ahead during peak winter season (November–March) — to secure preferred dune venues and sunset timings.",
    },
  ],
};
