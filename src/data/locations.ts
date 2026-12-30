export interface CentreCopy {
  slug?: string;
  contactBody?: string;
  faqs?: { q: string; a: string }[];
  metaTitle?: string;
  metaDescription?: string;
  cta?: string;
  h1: string;
  body: string;
  address: string;
  connectivity: string;
  capacity: string;
  features: string[];
  mapEmbed?: string;
  price?: string;
}

export interface ClientLogo {
  src: string;
  alt: string;
  height?: number;
}

export interface FaqGroup {
  category: string;
  items: { q: string; a: string }[];
}

export interface AreaDetail {
  slug: string;
  name: string;
  type: string;
  address: string;
  seats: string;
  centres?: number;
  transit: string;
  highlight: string;
  features: string[];
  img: string;
  heroBanner?: string;
  mapPopupImg?: string;
  gallery: string[];
  clients?: string[];
  clientLogos?: ClientLogo[];
  clientsHeading?: string;
  clientsSubheading?: string;
  centreCopy?: {
    managed?: CentreCopy;
    coworking?: CentreCopy;
  };
  secondManaged?: Partial<CentreCopy>;
  metaTitle?: string;
  metaDescription?: string;
  contactBody?: string;
  faqs?: { q: string; a: string }[];
  groupedFaqs?: FaqGroup[];
  lede?: string;
  amenities?: string[];
  centresHeading?: string;
  centresSubheading?: string;
  ctaHeading?: string;
  ctaDescription?: string;
  cardHeading?: string;
  h1?: string;
  cardCopy?: {
    managed?: { title: string; subline: string; tag?: "h2" | "h3" };
    managed2?: { title: string; subline: string; tag?: "h2" | "h3" };
    coworking?: { title: string; subline: string; tag?: "h2" | "h3" };
  };
  description: string;
  mapEmbed?: string;
}

export interface CityData {
  slug: string;
  name: string;
  basePath: string;
  heroImage: string;
  whyChooseImage?: string;
  h1?: string;
  centresHeading?: string;
  expect?: { heading: string; items: { title: string; desc: string }[] };
  metaTitle?: string;
  metaDescription?: string;
  faqs?: { q: string; a: string }[];
  contactTitle?: string;
  contactHighlight?: string;
  contactBody?: string;
  heroDescription: string;
  contactDescription: string;
  areas: AreaDetail[];
}

export const delhiCity: CityData = {
  slug: "delhi",
  name: "Delhi",
  basePath: "/delhi",
  heroImage: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/top-section-hero-image-managed-office-space-in-delhi.webp",
  whyChooseImage: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/why-choose-onward-for-your-workspace-in-delhi.webp",
  h1: "Coworking space in Delhi",
  centresHeading: "Explore Office Spaces Across Delhi",
  expect: {
    heading: "What to Expect from Onward Workspaces",
    items: [
      {
        title: "Amenities, Services and Flexibility",
        desc: "Discuss furnished workspace configurations, connectivity, meeting facilities, common areas, service support and commercial flexibility. Amenities and access conditions differ by building and plan; request a confirmed inclusions list for your shortlist.",
      },
      {
        title: "Plan for Team Size and Growth",
        desc: "Tell us how many people need desks today, whether you need cabins or collaboration areas, and how headcount may change over the next 6–12 months. A fit-for-purpose proposal should account for current operations and realistic expansion.",
      },
      {
        title: "Understand the Full Cost",
        desc: "Compare base fees, taxes, security deposits, internet and utilities, meeting-room credits, parking, fit-out costs and exit conditions. Ask for a written itemised quote rather than relying on a headline per-seat price.",
      },
      {
        title: "Questions to Ask During a Site Visit",
        desc: "Is the proposed inventory available on the target date? What is included? Are there restrictions on access or branding? What is the lock-in and notice period? How are service issues handled?",
      },
    ],
  },
  faqs: [
    { q: "Where can I find coworking space in Delhi?", a: "Explore Onward Workspaces options in Delhi and ask the team to confirm current availability and the exact property address." },
    { q: "Can I rent private office space in Delhi?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
    { q: "How much does office space cost in Delhi?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
    { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
    { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
  ],
  contactTitle: "Book a Workspace Tour or Request Pricing",
  contactHighlight: "Request Pricing",
  contactBody:
    "Ready to explore Delhi? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
  heroDescription:
    "Your next office should work for the people using it, not just look good in photographs. Find a workspace that fits the way your team works in Delhi. Onward Workspaces helps businesses explore coworking space in Delhi, furnished private offices and managed office solutions without the complexity of starting an office from scratch. Compare neighbourhoods, shortlist the right setting and arrange a tour before making a decision.",
  contactDescription:
    "From Connaught Place's CBD energy to the industrial hum of Okhla, our 5 Delhi centres put your team on the metro line, near your clients, and inside a workspace built for how the city actually works.",
  areas: [
    {
      slug: "okhla-phase-2",
      centres: 2,
      name: "Okhla Phase 2",
      type: "Managed Space + Coworking",
      address: "Okhla Industrial Area Phase II, South Delhi",
      seats: "500+ Desks",
      transit: "3 min to Harkesh Nagar Okhla Metro",
      highlight: "Scalable Enterprise Campuses & Turnkey Layouts",
      features: ["Large Team Suites", "Loading Bay", "High-Power Backup", "Gaming Zone"],
      img: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/centres-in-delhi/okhla-phasee-2.webp",
      heroBanner: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-2-page/top-banner-onward-in-okhla-phase-2.webp",
      mapPopupImg: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/map-pop-ups-micro-markets-in-delhi/okhla-phase-3-1.webp",
      gallery: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-2-page/gallery/1.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-2-page/gallery/2.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-2-page/gallery/3.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-2-page/gallery/4.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-2-page/gallery/5.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-2-page/gallery/6.webp",
      ],
      clients: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/okhla-phase-2/clients/1.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/okhla-phase-2/clients/2.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/okhla-phase-2/clients/3.webp",
      ],
      contactBody:
        "Ready to explore Okhla Phase 2, Delhi? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
      faqs: [
        { q: "Where can I find coworking space in Okhla Phase 2?", a: "Explore Onward Workspaces options in Okhla Phase 2, Delhi and ask the team to confirm current availability and the exact property address." },
        { q: "Can I rent private office space in Okhla Phase 2?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
        { q: "How much does office space cost in Okhla Phase 2?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
        { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
        { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
      ],
      centreCopy: {
        managed: {
          slug: "onward-workspaces-40",
          h1: "Custom-Built Space in Okhla Phase 2",
          body: "Explore Onward Workspaces' Custom-built space in Okhla Phase 2, Delhi. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "E 40/7, Okhla Industrial Estate, Phase II, New Delhi, 110020",
          connectivity: "Close to Govindpuri Metro Station",
          capacity: "130+ Seats",
          features: ["Dedicated Entrance", "Custom Layout and IT", "Power Backup", "Branded Workspace"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d886!2d77.2713204!3d28.5607212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3933b5e12f1%3A0xcc4ec74f441a4958!2se+40%2C+7%2C+Okhla+Rd%2C+Sarai+Jullena%2C+Okhla%2C+New+Delhi%2C+Delhi+110025!5e1!3m2!1sen!2sin!4v1",
        },
        coworking: {
          slug: "onward-workspaces-44",
          h1: "Coworking Space in Okhla Phase 2",
          body: "Explore Onward Workspaces' coworking centre in Okhla Phase 2, Delhi. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "E-44/3, Pocket D, Okhla Industrial Estate, Phase II, New Delhi, 110020",
          connectivity: "Close to Govindpuri Metro Station",
          capacity: "550+ Desks",
          features: ["Power Backup", "Meeting Rooms", "Parking Available", "Fully Furnished Workstations"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1773!2d77.2608127!3d28.5354842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce15eeab4f8df%3A0x59d58a0733101e7b!2sOnward+Workspaces-+Okhla+Industrial+Area!5e0!3m2!1sen!2sin!4v1",
          price: "₹8,000/seat",
        },
      },
      h1: "Office spaces in Okhla Phase 2",
      cardCopy: {
        managed: { title: "Custom-Built Office", subline: "130+ Seats" },
        coworking: { title: "Coworking Centre", subline: "550+ Seats" },
      },
      description:
        "Looking for a coworking space in Okhla Phase 2 or a private office in Okhla Phase 2, Delhi? Onward Workspaces helps growing teams assess practical workspace options in this business district. Review how many seats you need, the level of privacy you prefer and the facilities required for your day-to-day operations, then request a location-specific proposal.",
      lede: "Explore flexible cabins, dedicated desks and Custom-Built office space in Okhla Phase 2 across two centres designed for growing businesses and enterprise teams.",
      clientLogos: [
        { src: "/images/micro-market/logos/zoho-dark.png", alt: "Zoho logo", height: 33 },
        { src: "/images/micro-market/logos/knight-frank-dark.png", alt: "Knight Frank logo", height: 31 },
        { src: "/images/micro-market/logos/broomees-dark.svg", alt: "Broomees logo", height: 18 },
        { src: "/images/micro-market/logos/steampro-dark.png", alt: "Steam Pro logo", height: 30 },
        { src: "/images/micro-market/logos/credgenics-dark.png", alt: "Credgenics logo", height: 22 },
        { src: "/images/micro-market/logos/blur-dark.png", alt: "Blur logo", height: 30 },
      ],
      clientsHeading: "Enterprises at Okhla Phase 2",
      clientsSubheading: "Discover the businesses that call Onward Workspaces in Okhla Phase 2 their workplace.",
      groupedFaqs: [
        { category: "Coworking", items: [
          { q: "What options are available for coworking space in Okhla Phase 2?", a: "Onward Workspaces offers private cabins, dedicated desks, meeting rooms, day passes and virtual offices in Okhla Phase 2. Availability depends on the workspace type and your team’s requirements." },
          { q: "Can I visit a coworking space in Okhla Phase 2 before booking?", a: "Yes. Schedule a site visit to explore the centre, assess the facilities and review workspace options. Day passes are also available for businesses that want to try the space." },
        ] },
        { category: "Custom-Built Offices", items: [
          { q: "Can I get customised office space in Okhla Phase 2?", a: "Yes. Onward Workspaces offers Custom-Built offices with layouts tailored to your business. We handle design, fit-out and daily operations, with a dedicated entrance for the Custom-Built floor." },
          { q: "How long does a Custom-Built office take to set up?", a: "The move-in timeline depends on the office size, design, fit-out and availability. Share your requirements with our team to receive a proposed delivery schedule." },
          { q: "Is Custom-Built office space suitable for large enterprise teams?", a: "Yes. Our Okhla Phase 2 Custom-Built office has a capacity of 130+ seats. Share your team size, layout requirements and growth plans so we can assess a suitable configuration." },
        ] },
        { category: "Location and Pricing", items: [
          { q: "Is office space in Okhla Phase 2 accessible by metro?", a: "Okhla Phase 2 is served by the Delhi Metro network. Our team can confirm the nearest station and route for your selected centre when arranging your site visit." },
          { q: "How much does office space for rent in Okhla Phase 2 cost?", a: "Coworking starts at ₹8,000 per seat per month, subject to availability. Final pricing depends on the workspace type, team size and contract term. Custom-Built offices are quoted to your requirements. Contact us for a written quote and applicable taxes." },
        ] },
      ],
      amenities: ["High-speed Wi-Fi", "Meeting Rooms", "Pantry and Refreshments", "Power Backup", "Reception and Support"],
      centresHeading: "Office Space for Rent in Okhla Phase 2",
      centresSubheading: "Compare coworking and Custom-Built offices. Coworking starts at ₹8,000 per seat per month, with Custom-Built offices quoted to your requirements.",
      ctaHeading: "Visit Our Okhla Phase 2 Centres",
      ctaDescription: "Share your team size and workspace requirements. Our team will help you shortlist the right office and arrange a site visit.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1773!2d77.2608127!3d28.5354842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce15eeab4f8df%3A0x59d58a0733101e7b!2sOnward+Workspaces-+Okhla+Industrial+Area!5e0!3m2!1sen!2sin!4v1",
    },
    {
      slug: "okhla-phase-3",
      centres: 3,
      name: "Okhla Phase 3",
      type: "Managed Space + Coworking",
      address: "Okhla Industrial Area Phase III, South Delhi",
      seats: "900+ Desks",
      transit: "5 min to Govind Puri Metro Station",
      highlight: "Custom-Fitted Enterprise Floors & Collaborative Studios",
      features: ["Dedicated Server Room", "Cafeteria", "24/7 Security", "Ample Parking"],
      img: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/centres-in-delhi/okhla-phase-3.webp",
      heroBanner: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-3-page/top-banner-onward-in-okhla-phase-3.webp",
      mapPopupImg: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/map-pop-ups-micro-markets-in-delhi/okhla-phase-3.webp",
      gallery: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-3-page/gallery/1.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-3-page/gallery/2.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-3-page/gallery/3.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-3-page/gallery/4.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-3-page/gallery/5.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-3-page/gallery/6.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-3-page/gallery/7.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-3-page/gallery/8.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/okhla-phase-3-page/gallery/9.webp",
      ],
      clients: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/okhla-phase-3/clients/4.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/okhla-phase-3/clients/5.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/okhla-phase-3/clients/6.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/okhla-phase-3/clients/7.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/okhla-phase-3/clients/9.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/okhla-phase-3/clients/10.webp",
      ],
      metaTitle: "Coworking Space in Okhla Phase 3, Delhi | Office Space | Onward",
      metaDescription:
        "Explore coworking space and office space in Okhla Phase 3, Delhi with Onward Workspaces. Compare workspace options, request pricing and book a site visit.",
      contactBody:
        "Ready to explore Okhla Phase 3, Delhi? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
      faqs: [
        { q: "Where can I find coworking space in Okhla Phase 3?", a: "Explore Onward Workspaces options in Okhla Phase 3, Delhi and ask the team to confirm current availability and the exact property address." },
        { q: "Can I rent private office space in Okhla Phase 3?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
        { q: "How much does office space cost in Okhla Phase 3?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
        { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
        { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
      ],
      secondManaged: { slug: "onward-workspaces-151", address: "Plot No. 151, Okhla Industrial Estate, Phase III, New Delhi, 110020", mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505!2d77.2515362!3d28.5514101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce36f3a624753%3A0x25a0e624bd575ed5!2sOnward+Workspaces+-+Office+Space+in+Okhla+Phase+3!5e0!3m2!1sen!2sin!4v1" },
      centreCopy: {
        managed: {
          slug: "onward-workspaces-41",
          h1: "Custom-Built Space in Okhla Phase 3",
          body: "Explore Onward Workspaces' Custom-built space in Okhla Phase 3, Delhi. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "Plot No. 41, Okhla Industrial Estate, Phase III, New Delhi, 110020",
          connectivity: "Close to Okhla NSIC Metro Station",
          capacity: "300+ Seats",
          features: ["Dedicated Entrance", "Custom Layout and IT", "Power Backup", "Branded Workspace"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505!2d77.2604666!3d28.5535876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3d68a7b73c1%3A0x9876a14d32981ea5!2sOnward+Workspaces+-+Okhla+Phase+3!5e0!3m2!1sen!2sin!4v1",
        },
        coworking: {
          slug: "onward-workspaces-20",
          h1: "Coworking Space in Okhla Phase 3",
          body: "Explore Onward Workspaces' coworking centre in Okhla Phase 3, Delhi. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "Plot No. 20, Okhla Industrial Estate, Phase III, New Delhi, 110020",
          connectivity: "Close to Okhla NSIC Metro Station",
          capacity: "870+ Seats",
          features: ["Power Backup", "Meeting Rooms", "Pantry and Café Area", "Parking Available"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505!2d77.264432!3d28.5535863!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce30c7f783cb1%3A0xcbb8b1da41205f9f!2sOnward+Workspaces+-+NSIC+Okhla+Phase+3!5e0!3m2!1sen!2sin!4v1",
          price: "₹12,000/seat",
        },
      },
      h1: "Office spaces in Okhla Phase 3",
      cardCopy: {
        managed: { title: "Custom-Built Office", subline: "300+ Seats" },
        managed2: { title: "Custom-Built Office", subline: "200+ Seats" },
        coworking: { title: "Coworking Centre", subline: "870+ Seats" },
      },
      description:
        "Looking for coworking space in Okhla Phase 3 or a private office in Okhla Phase 3, Delhi? Onward Workspaces helps growing teams assess practical workspace options in this business district. Review how many seats you need, the level of privacy you prefer and the facilities required for your day-to-day operations, then request a location-specific proposal.",
      lede: "Find flexible coworking and Custom-Built office space in Okhla Phase 3 across three centres designed for growing companies and enterprise teams.",
      clientLogos: [
        { src: "/images/micro-market/logos/dp-world-dark.png", alt: "DP World logo", height: 40 },
        { src: "/images/micro-market/logos/thermax-dark.png", alt: "Thermax logo", height: 46 },
        { src: "/images/micro-market/logos/teleperformance-dark.png", alt: "Teleperformance logo", height: 23 },
        { src: "/images/micro-market/logos/hudle-dark.png", alt: "Hudle logo", height: 32 },
        { src: "/images/micro-market/logos/bluent-dark.png", alt: "BluEnt logo", height: 24 },
        { src: "/images/micro-market/logos/identiqa-dark.png", alt: "Identiqa logo", height: 27 },
      ],
      clientsHeading: "Enterprises at Okhla Phase 3",
      clientsSubheading: "Meet the businesses that have chosen Onward Workspaces in Okhla Phase 3.",
      groupedFaqs: [
        { category: "Coworking", items: [
          { q: "What options are available for coworking space in Okhla Phase 3?", a: "Onward Workspaces offers private cabins, dedicated desks, meeting rooms and day passes at its Okhla Phase 3 coworking centre, which has a capacity of 870+ seats. Contact our team to confirm availability." },
          { q: "Can I try a coworking space in Okhla Phase 3 before booking?", a: "Yes. Day passes let you experience the coworking centre for a day. You can also arrange a site visit to assess the workspace, amenities and seating options for your team." },
        ] },
        { category: "Custom-Built Offices", items: [
          { q: "Is office space in Okhla Phase 3 suitable for large enterprise teams?", a: "Onward Workspaces has two Custom-Built office centres in Okhla Phase 3, with capacities of 300+ and 200+ seats respectively. Share your headcount and layout requirements so we can recommend a suitable centre." },
          { q: "Can I customise an office to suit my business requirements?", a: "Yes. Our Custom-Built offices can be designed around your team size, operational needs and preferred layout. Onward Workspaces handles the design, fit-out and daily office operations." },
        ] },
        { category: "Pricing and Site Visits", items: [
          { q: "How much does office space for rent in Okhla Phase 3 cost?", a: "Coworking starts at ₹12,000 per seat per month, subject to availability. Final pricing depends on workspace type, team size and contract term. Custom-Built offices are quoted to your brief. Request a written quote for pricing and applicable taxes." },
          { q: "How can I schedule a site visit in Okhla Phase 3?", a: "Submit an enquiry with your preferred workspace, team size and move-in timeline. Our team will shortlist suitable centres and arrange a tour to help you evaluate the office before booking." },
        ] },
      ],
      amenities: ["High-speed Wi-Fi", "Meeting Rooms", "Pantry and Refreshments", "Power Backup", "Reception and Support"],
      centresHeading: "Office Space for Rent in Okhla Phase 3",
      centresSubheading: "Compare three centres offering flexible coworking from ₹12,000 per seat per month and Custom-Built offices with tailored pricing.",
      ctaHeading: "Visit Our Okhla Phase 3 Centres",
      ctaDescription: "Share your workspace requirements. We will help you compare centres and schedule a site visit for your team.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.2!2d77.2750!3d28.5250!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3e1a4b0b0b1%3A0x1234567891!2sOkhla+Phase+3%2C+New+Delhi!5e0!3m2!1sen!2sin!4v1",
    },
    {
      slug: "mohan-estate",
      centres: 1,
      name: "Mohan Cooperative",
      type: "Coworking",
      address: "Mohan Cooperative Industrial Estate, Mathura Road, New Delhi",
      seats: "600+ Desks",
      transit: "Direct Access from Mohan Estate Metro",
      highlight: "Grand Atrium Offices & Logistics-Connected Suites",
      features: ["National Highway Access", "Ample Parking", "Terrace Garden", "High-Speed WiFi"],
      img: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/centres-in-delhi/mohan-cooperative.webp",
      heroBanner: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/mohan-cooperative-page/top-banner-onward-in-mohan-estate.webp",
      mapPopupImg: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/map-pop-ups-micro-markets-in-delhi/mohan-cooperative.webp",
      gallery: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/mohan-cooperative-page/gallery/1.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/mohan-cooperative-page/gallery/2.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/mohan-cooperative-page/gallery/3.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/mohan-cooperative-page/gallery/4.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/mohan-cooperative-page/gallery/5.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/mohan-cooperative-page/gallery/6.webp",
      ],
      metaTitle: "Coworking Space in Mohan Estate, Delhi | Office Space | Onward",
      metaDescription:
        "Explore coworking space and office space in Mohan Estate, Delhi with Onward Workspaces. Compare workspace options, request pricing and book a site visit.",
      contactBody:
        "Ready to explore Mohan Estate, Delhi? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
      faqs: [
        { q: "Where can I find coworking space in Mohan Estate?", a: "Explore Onward Workspaces options in Mohan Estate, Delhi and ask the team to confirm current availability and the exact property address." },
        { q: "Can I rent private office space in Mohan Estate?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
        { q: "How much does office space cost in Mohan Estate?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
        { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
        { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
      ],
      centreCopy: {
        coworking: {
          slug: "onward-workspaces-mohan-estate",
          h1: "Coworking Centre in Mohan Estate",
          body: "Explore Onward Workspaces Mohan Estate, an Onward Workspaces location associated with Mohan Estate, Delhi. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "B1/A5, Block E, Mohan Cooperative Industrial Estate, Badarpur, New Delhi, 110044",
          connectivity: "Close to Mohan Estate Metro Station",
          capacity: "480+ Seats",
          features: ["Power Backup", "Meeting Rooms", "Pantry and Café Area", "Parking Available"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505!2d77.2924615!3d28.5092562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce7ea642fcfc9%3A0xaa4d12b765032085!2sOnward+Workspaces+Mohan+Cooperative!5e0!3m2!1sen!2sin!4v1",
          price: "₹7,000/seat",
        },
      },
      h1: "Office space in Mohan Estate",
      cardCopy: {
        coworking: { title: "Coworking Centre", subline: "480+ Seats" },
      },
      description:
        "Looking for coworking space in Mohan Estate or a private office in Mohan Estate, Delhi? Onward Workspaces helps growing teams assess practical workspace options in this business district. Review how many seats you need, the level of privacy you prefer and the facilities required for your day-to-day operations, then request a location-specific proposal.",
      lede: "Explore flexible cabins, dedicated desks and meeting rooms in Mohan Cooperative, South Delhi, at a centre designed for growing businesses and teams.",
      clientLogos: [
        { src: "/images/micro-market/logos/instantpay-dark.png", alt: "Instantpay logo", height: 28 },
        { src: "/images/micro-market/logos/terra-modus-dark.png", alt: "Terra Modus logo", height: 34 },
        { src: "/images/micro-market/logos/nvm-infotech-dark.png", alt: "NVM Infotech logo", height: 24 },
      ],
      clientsHeading: "Enterprises at Mohan Cooperative",
      clientsSubheading: "Discover the businesses that call Onward Workspaces in Mohan Cooperative their workplace.",
      groupedFaqs: [
        { category: "Coworking", items: [
          { q: "What options are available for coworking space in Mohan Estate?", a: "Onward Workspaces offers private cabins, dedicated desks, meeting rooms and day passes at its Mohan Cooperative centre, which has a capacity of 480+ seats. Contact our team to confirm availability." },
          { q: "Can I visit the Mohan Estate coworking centre before booking?", a: "Yes. Schedule a site visit to explore the centre, assess the facilities and review seating options for your team. Day passes are also available for businesses that want to try the space." },
        ] },
        { category: "Location and Pricing", items: [
          { q: "Is office space in Mohan Estate accessible by metro?", a: "Our Mohan Cooperative centre is close to Mohan Estate Metro Station. Our team can share directions and parking details when arranging your site visit." },
          { q: "How much does office space for rent in Mohan Estate cost?", a: "Coworking starts at ₹7,000 per seat per month, subject to availability. Final pricing depends on the workspace type, team size and contract term. Contact us for a written quote and applicable taxes." },
          { q: "How can I schedule a site visit in Mohan Estate?", a: "Submit an enquiry with your preferred workspace, team size and move-in timeline. Our team will confirm available seats and arrange a tour of the Mohan Cooperative centre." },
        ] },
      ],
      amenities: ["High-speed Wi-Fi", "Meeting Rooms", "Pantry and Refreshments", "Power Backup", "Reception and Support"],
      centresHeading: "Office Space for Rent in Mohan Estate",
      centresSubheading: "Explore a 480+ seat coworking centre in Mohan Cooperative, with coworking starting at ₹7,000 per seat per month.",
      ctaHeading: "Visit Our Mohan Cooperative Centre",
      ctaDescription: "Share your team size and workspace requirements. Our team will help you find the right setup and arrange a site visit.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.5!2d77.2800!3d28.5180!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3e1a4b0b0b1%3A0x1234567892!2sMohan+Cooperative+Industrial+Estate%2C+New+Delhi!5e0!3m2!1sen!2sin!4v1",
    },
    {
      slug: "connaught-place",
      centres: 2,
      name: "Connaught Place",
      type: "Managed Space + Coworking",
      address: "Outer Circle & Barakhamba Road, Connaught Place, New Delhi",
      seats: "550+ Desks",
      transit: "2 min walk to Rajiv Chowk Metro",
      highlight: "CBD Landmark with Executive Boardrooms & Private Suites",
      features: ["Valet Parking", "24/7 Access", "Executive Boardrooms", "Cafeteria Lounge"],
      img: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/centres-in-delhi/connaught-place.webp",
      heroBanner: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/connaught-place-page/top-banner-onward-in-cp.webp",
      mapPopupImg: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/map-pop-ups-micro-markets-in-delhi/connaught-place.webp",
      gallery: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/connaught-place-page/gallery/1.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/connaught-place-page/gallery/2.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/connaught-place-page/gallery/3.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/connaught-place-page/gallery/4.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/connaught-place-page/gallery/5.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/connaught-place-page/gallery/6.webp",
      ],
      contactBody:
        "Ready to explore Connaught Place, Delhi? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
      faqs: [
        { q: "Where can I find coworking space in Connaught Place?", a: "Explore Onward Workspaces options in Connaught Place, Delhi and ask the team to confirm current availability and the exact property address." },
        { q: "Can I rent private office space in Connaught Place?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
        { q: "How much does office space cost in Connaught Place?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
        { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
        { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
      ],
      centreCopy: {
        managed: {
          slug: "onward-workspaces-l-block",
          h1: "Custom-Built Space in Connaught Place",
          body: "Explore Onward Workspaces' Custom-built space in Connaught Place, Delhi. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "Second Floor, L-51 to 54, Connaught Circus, Connaught Place, New Delhi, 110001",
          connectivity: "Close to Rajiv Chowk Metro Station",
          capacity: "240+ Seats",
          features: ["Custom Layout and IT", "Branded Workspace", "Dedicated Entrance", "24/7 Access", "Power Backup"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501!2d77.2218464!3d28.6351729!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfdf963a51833%3A0x1be2ff4cc835d362!2sOnward+Workspaces+-+Office+space+in+Connaught+Place!5e0!3m2!1sen!2sin!4v1",
        },
        coworking: {
          slug: "onward-workspaces-ece-house",
          h1: "Coworking Space in Connaught Place",
          body: "Explore Onward Workspaces' coworking centre in Connaught Place, Delhi. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "ECE House, Plot No. 28, Kasturba Gandhi Marg, Connaught Place, New Delhi, 110001",
          connectivity: "Close to Rajiv Chowk Metro Station",
          capacity: "250+ Seats",
          features: ["Central Delhi Address", "Meeting Rooms", "Power Backup", "Pantry and Café Area"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501!2d77.2218626!3d28.6300416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfdbccfa0bb37%3A0x8b66f007c4fd4383!2sOnward+Workspaces+-+Coworking+Space+in+Connaught+Place!5e0!3m2!1sen!2sin!4v1",
          price: "₹39,000/seat",
        },
      },
      h1: "Office space in Connaught Place",
      cardCopy: {
        managed: { title: "Custom-Built Office", subline: "240+ Seats" },
        coworking: { title: "Coworking Centre", subline: "250+ Seats" },
      },
      description:
        "Looking for coworking space in Connaught Place or a private office in Connaught Place, Delhi? Onward Workspaces helps growing teams assess practical workspace options in this business district. Review how many seats you need, the level of privacy you prefer and the facilities required for your day-to-day operations, then request a location-specific proposal.",
      lede: "Find office space in Connaught Place for your business. Choose coworking at ECE House or a dedicated managed office at L Block, in the heart of Central Delhi.",
      clientLogos: [
        { src: "/images/micro-market/logos/pfc-dark.png", alt: "PFC logo", height: 46 },
        { src: "/images/micro-market/logos/nuvama-dark.png", alt: "Nuvama logo", height: 25 },
        { src: "/images/micro-market/logos/bnp-paribas-dark.png", alt: "BNP Paribas logo", height: 23 },
        { src: "/images/micro-market/logos/buglerock-dark.png", alt: "BugleRock logo", height: 24 },
        { src: "/images/micro-market/logos/neo-dark.png", alt: "Neo logo", height: 46 },
      ],
      clientsHeading: "Enterprises at Connaught Place",
      clientsSubheading: "Meet the businesses that choose Onward Workspaces in Central Delhi.",
      groupedFaqs: [
        { category: "Coworking", items: [
          { q: "What options are available for coworking space in Connaught Place?", a: "ECE House provides a coworking centre with 250+ seats. Discuss private workspace requirements, team seating and meeting facilities with our team based on current availability." },
          { q: "Can I visit the coworking centre before booking?", a: "Yes. Arrange a site visit to ECE House to assess its workspace configuration, meeting facilities and daily access. You can also request a tour of the L Block managed office." },
        ] },
        { category: "Managed Offices", items: [
          { q: "Can I find a dedicated office space in Connaught Place for rent?", a: "Onward Workspaces offers a managed office at L Block with 240+ seats. Share your headcount and design requirements to discuss an exclusive workplace and a tailored commercial proposal." },
          { q: "Which Connaught Place centre is suitable for enterprise teams?", a: "ECE House suits businesses considering flexible seating, while L Block offers dedicated managed office space. The best option depends on your team size, privacy requirements and preferred move-in date." },
          { q: "What amenities are available at the Connaught Place centres?", a: "The published centre listings include internet, meeting rooms, café access and IT support. The L Block office also lists a dedicated entrance and tailored layout. Confirm plan-specific inclusions." },
        ] },
        { category: "Location and Pricing", items: [
          { q: "Are these offices accessible from Rajiv Chowk Metro Station?", a: "Both centres are listed close to Rajiv Chowk Metro Station. ECE House is on Kasturba Gandhi Marg, while the managed office is at L-51 to 54, Connaught Circus." },
          { q: "How much does office space in Connaught Place cost?", a: "Coworking at ECE House starts from ₹39,000 per seat. L Block managed office pricing is on request. Ask for an itemised quotation covering billing period, taxes, deposit and services." },
        ] },
      ],
      amenities: ["High-speed Wi-Fi", "Meeting Rooms", "Pantry and Café", "Power Backup", "IT and Housekeeping Support"],
      centresHeading: "Office Space in Connaught Place",
      centresSubheading: "Explore two centres: 250+ seats at ECE House from ₹39,000 per seat, and 240+ seats in a managed office at L Block, with pricing on request.",
      ctaHeading: "Visit Our Connaught Place Centres",
      ctaDescription: "Explore our Connaught Place centres and share your workplace requirements. We will help you compare flexible seating and dedicated office options.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.5!2d77.2170!3d28.6320!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37b741d057%3A0xcdee88e47393c3f1!2sConnaught+Place%2C+New+Delhi!5e0!3m2!1sen!2sin!4v1",
    },
    {
      slug: "janakpuri",
      centres: 1,
      name: "Janakpuri",
      type: "Coworking",
      address: "District Centre, Janakpuri, West Delhi",
      seats: "300+ Desks",
      transit: "Direct Access from Janakpuri West Metro Station",
      highlight: "Accessible West Delhi Hub for Local Teams & Startups",
      features: ["Metro-Adjacent", "Flexible Lease Terms", "High-Speed WiFi", "Meeting Credits"],
      img: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/centres-in-delhi/janakpuri.webp",
      heroBanner: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/janakpuri-page/top-banner-onward-in-janakpuri.webp",
      mapPopupImg: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/map-pop-ups-micro-markets-in-delhi/janakpuri.webp",
      gallery: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/janakpuri-page/gallery/1.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/janakpuri-page/gallery/2.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/janakpuri-page/gallery/3.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/janakpuri-page/gallery/4.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/janakpuri-page/gallery/5.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/delhi/janakpuri-page/gallery/6.webp",
      ],
      metaTitle: "Coworking Space in Janakpuri, Delhi | Office Space | Onward",
      metaDescription:
        "Explore coworking space and office space in Janakpuri, Delhi with Onward Workspaces. Compare workspace options, request pricing and book a site visit.",
      contactBody:
        "Ready to explore Janakpuri, Delhi? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
      faqs: [
        { q: "Where can I find coworking space in Janakpuri?", a: "Explore Onward Workspaces options in Janakpuri, Delhi and ask the team to confirm current availability and the exact property address." },
        { q: "Can I rent private office space in Janakpuri?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
        { q: "How much does office space cost in Janakpuri?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
        { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
        { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
      ],
      centreCopy: {
        coworking: {
          slug: "onward-workspaces-janakpuri",
          metaTitle: "Onward Workspaces Janakpuri | Office Space in Janakpuri, Delhi",
          metaDescription:
            "Explore Onward Workspaces in Janakpuri, Delhi. View workspace options, amenities and location details, and request a tailored quote or office tour.",
          h1: "Coworking Space in Janakpuri",
          body: "Explore Onward Workspaces' coworking centre in Janakpuri, Delhi. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "A1-175 & 176, Janakpuri East, New Delhi",
          connectivity: "Close to Janakpuri East Metro Station",
          capacity: "600+ Seats",
          features: ["West Delhi Address", "Meeting Rooms", "Power Backup", "Pantry and Café Area"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3502!2d77.074238!3d28.627846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2z!5e0!3m2!1sen!2sin!4v1",
          price: "₹12,000/seat",
        },
      },
      h1: "Office space in Janakpuri",
      cardCopy: {
        coworking: { title: "Coworking Centre", subline: "600+ Seats" },
      },
      description:
        "Looking for coworking space in Janakpuri or a private office in Janakpuri, Delhi? Onward Workspaces helps growing teams assess practical workspace options in this business district. Review how many seats you need, the level of privacy you prefer and the facilities required for your day-to-day operations, then request a location-specific proposal.",
      lede: "Looking for office space for rent in Janakpuri? Explore flexible workspaces in West Delhi with Onward Workspaces. Find a professional setting suited to your team's seating, privacy and operational requirements.",
      groupedFaqs: [
        { category: "", items: [
          { q: "Where can I find coworking space in Janakpuri?", a: "Onward Workspaces has a coworking centre in Janakpuri, West Delhi. Businesses can explore workspace configurations based on headcount, desired privacy and operational needs. Contact our team to confirm available inventory and schedule a tour." },
          { q: "What types of office space for rent in Janakpuri are available?", a: "Explore flexible coworking options suited to growing businesses. If your team needs a private office or managed workspace, discuss your preferred layout, seating and service requirements with us to confirm suitable inventory." },
          { q: "How much does coworking in Janakpuri cost?", a: "The Janakpuri centre lists a starting rate of ₹12,000 per seat. Final pricing depends on team size, workspace configuration, agreement terms and availability. Request an itemised quotation confirming billing frequency, applicable taxes and inclusions." },
          { q: "Can growing businesses arrange a site visit in Janakpuri?", a: "Yes. Share your team size, preferred move-in date and contact details through our enquiry form. Our team can arrange a suitable tour so you can assess the workspace layout, meeting facilities, access and commute before deciding." },
          { q: "What should businesses check before renting an office in Janakpuri?", a: "Review seating availability, accessibility, workspace privacy, service inclusions, internet and meeting room policies. Confirm total costs, security deposit, notice period and lock-in terms in writing before finalising the workspace." },
        ] },
      ],
      centresHeading: "Explore Coworking in Janakpuri",
      centresSubheading: "1 centre · Coworking",
      ctaHeading: "Book a Workspace Tour or Request Pricing",
      ctaDescription: "Planning your next office in West Delhi? Share your team size and workspace requirements. Our team will help you explore suitable configurations, confirm pricing and arrange a site visit.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.8!2d77.0860!3d28.6200!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d04b0b0b0b1%3A0x1234567893!2sJanakpuri+District+Centre%2C+New+Delhi!5e0!3m2!1sen!2sin!4v1",
    },
  ],
};

export const noidaCity: CityData = {
  slug: "noida",
  name: "Noida",
  basePath: "/noida",
  heroImage: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/top-section-hero-image-managed-office-space-in-noida.webp",
  whyChooseImage: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/why-choose-onward-for-your-workspace-in-noida.webp",
  metaTitle: "Coworking Space in Noida | Office Space | Onward",
  metaDescription:
    "Explore coworking space and office space in Noida with Onward Workspaces. Compare workspace options, request pricing and book a site visit.",
  h1: "Office space in Noida",
  centresHeading: "Explore Office Space Across Noida",
  expect: delhiCity.expect,
  faqs: [
    { q: "Where can I find coworking space in Noida?", a: "Explore Onward Workspaces options in Noida and ask the team to confirm current availability and the exact property address." },
    { q: "Can I rent private office space in Noida?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
    { q: "How much does office space cost in Noida?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
    { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
    { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
  ],
  contactTitle: "Book a Workspace Tour or Request Pricing",
  contactHighlight: "Request Pricing",
  contactBody:
    "Ready to explore Noida? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
  heroDescription:
    "Your next office should work for the people using it, not just look good in photographs. Find a workspace that fits the way your team works in Noida. Onward Workspaces helps businesses explore coworking space in Noida, furnished private offices and managed office solutions without the complexity of starting an office from scratch. Compare neighbourhoods, shortlist the right setting and arrange a tour before making a decision.",
  contactDescription:
    "From the institutional calm of Sector 4 to the expressway energy of Sector 126 and 132, our Noida centres put your team close to the city's biggest tech parks and best connected to Delhi NCR.",
  areas: [
    {
      slug: "noida-sector-4",
      centres: 1,
      name: "Sector 4",
      type: "Managed Space",
      address: "Sector 4 Institutional Area, Noida",
      seats: "400+ Desks",
      transit: "10 min to Noida Sector 15 Metro Station",
      highlight: "Managed Enterprise Floors in a Well-Connected Civic Hub",
      features: ["24/7 Security", "Ample Parking", "Dedicated Server Room", "Cafeteria"],
      img: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/centres-in-noida/sector-4.webp",
      heroBanner: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-4-page/top-banner-onward-in-sector-4-noida.webp",
      mapPopupImg: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/map-pop-ups-micro-markets-in-noida/sector-4.webp",
      gallery: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-4-page/gallery/1.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-4-page/gallery/2.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-4-page/gallery/3.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-4-page/gallery/4.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-4-page/gallery/5.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-4-page/gallery/6.webp",
      ],
      metaTitle: "Coworking Space in Sector 4, Noida | Office Space | Onward",
      metaDescription:
        "Explore coworking space and office space in Sector 4, Noida with Onward Workspaces. Compare workspace options, request pricing and book a site visit.",
      contactBody:
        "Ready to explore Sector 4, Noida? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
      faqs: [
        { q: "Where can I find coworking space in Sector 4?", a: "Explore Onward Workspaces options in Sector 4, Noida and ask the team to confirm current availability and the exact property address." },
        { q: "Can I rent private office space in Sector 4?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
        { q: "How much does office space cost in Sector 4?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
        { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
        { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
      ],
      centreCopy: {
        managed: {
          slug: "onward-workspaces-sector-4-noida",
          metaTitle: "Onward Workspaces Sector 4 Noida | Office Space in Sector 4, Noida",
          metaDescription:
            "Explore Onward Workspaces Sector 4 Noida in Sector 4, Noida. View workspace options, amenities and location details, and request a tailored quote or office",
          cta: "Schedule a Visit",
          h1: "Office space in Sector 4",
          body: "Explore Onward Workspaces' Custom built space in Sector 4, Noida. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "First Floor, A-110, Sector 4, Noida, Uttar Pradesh, 201301",
          connectivity: "Nearest metro station: Noida Sector 16",
          capacity: "900+ Seats",
          features: ["Custom Layout and IT", "Branded Workspace", "24/7 Access", "Power Backup"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503!2d77.3210315!3d28.5820177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5994e48bce3%3A0xf973352989a0181b!2sOnward+Workspaces-+Sector+4+Noida!5e0!3m2!1sen!2sin!4v1",
        },
      },
      h1: "Office space in Sector 4",
      cardCopy: {
        managed: { title: "Custom-Built Office", subline: "900+ Seats" },
      },
      description:
        "Looking for coworking space in Sector 4 or a private office in Sector 4, Noida? Onward Workspaces helps growing teams assess practical workspace options in this business district. Review how many seats you need, the level of privacy you prefer and the facilities required for your day-to-day operations, then request a location-specific proposal.",
      lede: "Establish a dedicated workplace in Sector 4, Noida. For businesses comparing coworking space in Noida Sector 4, our managed office offers a tailored alternative.",
      clientLogos: [
        { src: "/images/micro-market/logos/accenture-dark.png", alt: "Accenture logo", height: 26 },
        { src: "/images/micro-market/logos/opraah-dark.png", alt: "Opraah FX logo", height: 27 },
        { src: "/images/micro-market/logos/tvs-dark.png", alt: "TVS Supply Chain Solutions logo", height: 46 },
        { src: "/images/micro-market/logos/wow-momo-dark.png", alt: "Wow! Momo logo", height: 39 },
        { src: "/images/micro-market/logos/channelplay-dark.png", alt: "Channelplay logo", height: 23 },
      ],
      clientsHeading: "Enterprises in Noida",
      clientsSubheading: "Meet the businesses that choose Onward Workspaces in Noida.",
      groupedFaqs: [
        { category: "Workspace Options", items: [
          { q: "What office space for rent in Noida Sector 4 does Onward offer?", a: "Onward Workspaces lists a dedicated managed office with 900+ seats at A-110, Sector 4. Businesses can request a layout and commercial proposal based on current availability." },
          { q: "Is coworking space in Noida Sector 4 available at this centre?", a: "The Sector 4 centre is currently listed as a managed office rather than a separate coworking centre. Discuss your seating needs with our team to determine the right solution." },
        ] },
        { category: "Managed Offices", items: [
          { q: "Can the managed office be tailored to my organisation?", a: "The centre lists tailored layout and IT options and a branded workspace. Discuss your design, operational requirements and preferred move-in date to establish the scope." },
          { q: "Is the Sector 4 centre suitable for larger corporate teams?", a: "The centre has a published capacity of 900+ seats, making it worth assessing for enterprise workplace requirements. Our team can confirm available capacity and the space allocation for your headcount." },
          { q: "What facilities are available in the Sector 4 managed office?", a: "The published listing includes power backup, IT support, meeting rooms, café access and housekeeping. Confirm the service inclusions, access rights and any additional charges in your proposal." },
        ] },
        { category: "Location and Pricing", items: [
          { q: "Which metro station serves the Sector 4 office?", a: "The centre at A-110 is listed near Noida Sector 16 Metro Station. Our team can provide the recommended route and access instructions when arranging a site visit." },
          { q: "How much does office space for rent in Noida Sector 4 cost?", a: "Managed office pricing is provided on request. Your quotation will depend on seating, layout, fit-out scope, service inclusions and agreement terms. Request a detailed commercial proposal." },
        ] },
      ],
      amenities: ["High-speed Wi-Fi", "Meeting Rooms", "Pantry and Café", "Power Backup", "IT and Housekeeping Support"],
      centresHeading: "Managed Office Space in Noida Sector 4",
      centresSubheading: "Explore our 900+ seat managed office at A-110, Sector 4, near Noida Sector 16 Metro Station. Pricing is tailored to your requirements.",
      ctaHeading: "Visit Our Noida Sector 4 Centre",
      ctaDescription: "Tell us your headcount, layout preferences and business requirements. Our team will arrange a visit and prepare a suitable managed office proposal.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.5!2d77.3150!3d28.5850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce45f95d0f0f1%3A0x1234567894!2sSector+4%2C+Noida!5e0!3m2!1sen!2sin!4v1",
    },
    {
      slug: "noida-sector-126",
      centres: 1,
      name: "Sector 126",
      type: "Coworking",
      address: "Noida-Greater Noida Expressway, Sector 126, Noida",
      seats: "480+ Desks",
      transit: "Direct Expressway Ramp & Okhla Bird Sanctuary Metro",
      highlight: "Custom-Fitted MNC Headquarters & High-Growth Pods",
      features: ["Green Certified", "Multi-Cuisine Cafe", "Dual High-Speed ISP", "Podcast Studio"],
      img: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/centres-in-noida/sector-126.webp",
      heroBanner: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-126-page/top-banner-onward-in-sector-126-noida.webp",
      mapPopupImg: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/map-pop-ups-micro-markets-in-noida/sector-126.webp",
      gallery: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-126-page/gallery/1.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-126-page/gallery/2.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-126-page/gallery/3.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-126-page/gallery/4.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-126-page/gallery/5.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-126-page/gallery/6.webp",
      ],
      metaTitle: "Coworking Space in Sector 126, Noida | Office Space | Onward",
      metaDescription:
        "Explore coworking space and office space in Sector 126, Noida with Onward Workspaces. Compare workspace options, request pricing and book a site visit.",
      faqs: [
        { q: "Where can I find coworking space in Sector 126?", a: "Explore Onward Workspaces options in Sector 126, Noida and ask the team to confirm current availability and the exact property address." },
        { q: "Can I rent private office space in Sector 126?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
        { q: "How much does office space cost in Sector 126?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
        { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
        { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
      ],
      contactBody:
        "Ready to explore Sector 126, Noida? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
      centreCopy: {
        coworking: {
          slug: "onward-workspaces-sector-126-noida",
          metaTitle: "Onward Workspaces Sector 126 Noida | Office Space in Sector 126, Noida",
          metaDescription:
            "Explore Onward Workspaces Sector 126 Noida in Sector 126, Noida. View workspace options, amenities and location details, and request a tailored quote or office",
          h1: "Office space in Sector 126",
          body: "Explore Onward Workspaces' coworking space in Sector 126, Noida. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "3rd and 4th Floor, Ace Studio, Plot No. 1B, Raipur Khadar, Sector 126, Noida, Uttar Pradesh, 201313",
          connectivity: "Near Noida Sector 142 Metro Station",
          capacity: "480+ Seats",
          features: ["Power Backup", "Meeting Rooms", "Pantry and Café Area", "Parking Available"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506!2d77.3394919!3d28.5427405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce77ee8c7b4e5%3A0xb28e92472e1dc15c!2sOnward+Workspaces+-+Coworking+Space+in+Noida!5e0!3m2!1sen!2sin!4v1",
          price: "₹8,500/seat",
        },
      },
      h1: "Office space in Sector 126",
      cardCopy: {
        coworking: { title: "Coworking Centre", subline: "480+ Seats" },
      },
      description:
        "Looking for coworking space in Sector 126 or a private office in Sector 126, Noida? Onward Workspaces helps growing teams assess practical workspace options in this business district. Review how many seats you need, the level of privacy you prefer and the facilities required for your day-to-day operations, then request a location-specific proposal.",
      lede: "Build your next workplace at Ace Studio. Explore flexible office space in Noida Sector 126 with team seating, meeting rooms and operational support for growing businesses.",
      clientLogos: [
        { src: "/images/micro-market/logos/accenture-dark.png", alt: "Accenture logo", height: 26 },
        { src: "/images/micro-market/logos/opraah-dark.png", alt: "Opraah FX logo", height: 27 },
        { src: "/images/micro-market/logos/tvs-dark.png", alt: "TVS Supply Chain Solutions logo", height: 46 },
        { src: "/images/micro-market/logos/channelplay-dark.png", alt: "Channelplay logo", height: 23 },
        { src: "/images/micro-market/logos/wow-momo-dark.png", alt: "Wow! Momo logo", height: 39 },
        { src: "/images/micro-market/logos/credgenics-dark.png", alt: "Credgenics logo", height: 22 },
      ],
      clientsHeading: "Enterprises at Noida",
      clientsSubheading: "Meet the businesses that choose Onward Workspaces for their workplace in Noida.",
      groupedFaqs: [
        { category: "Coworking", items: [
          { q: "What coworking space in Noida Sector 126 does Onward offer?", a: "Our Ace Studio centre has a capacity of 480+ seats. Businesses can discuss team seating, private workspace requirements and meeting room access, subject to current availability." },
          { q: "Can I visit the Sector 126 coworking centre before booking?", a: "Yes. Arrange a site visit to review the workspace layout, meeting facilities and team seating options. Our team can help assess the space against your business requirements." },
        ] },
        { category: "Office Space for Businesses", items: [
          { q: "Can I find private office space in Noida Sector 126?", a: "Share your team size, preferred layout and privacy requirements. Onward Workspaces can confirm suitable private office or team seating configurations at Ace Studio based on available inventory." },
          { q: "Is Sector 126 suitable for growing businesses and enterprise teams?", a: "Yes. The centre offers professional workspace infrastructure, meeting facilities and workplace support. Discuss your headcount, move-in timeline and expansion requirements with our team." },
          { q: "What amenities are available at the Sector 126 centre?", a: "Amenities include high-speed internet, meeting rooms, café access, backup power, parking, IT assistance and housekeeping. Confirm services and access conditions for your selected plan." },
        ] },
        { category: "Location and Pricing", items: [
          { q: "Where is the Onward Workspaces centre in Noida Sector 126?", a: "The centre is on the third and fourth floors of Ace Studio, Plot 1B, Raipur Khadar, Sector 126, Noida. Contact our team for directions and help planning your visit." },
          { q: "How much does office space for rent in Noida Sector 126 cost?", a: "Coworking starts from ₹8,500 per seat. Final pricing depends on team size, workspace layout, contract terms and availability. Request a quote confirming taxes, billing frequency and inclusions." },
        ] },
      ],
      amenities: ["High-speed Wi-Fi", "Meeting Rooms", "Pantry and Café", "Power Backup", "IT and Housekeeping Support"],
      centresHeading: "Office Space for Rent in Noida Sector 126",
      centresSubheading: "Explore our 480+ seat coworking centre at Ace Studio, with pricing from ₹8,500 per seat. Find a workspace aligned with your team size and operational needs.",
      ctaHeading: "Visit Our Noida Sector 126 Centre",
      ctaDescription: "Share your team size and workspace requirements. Our team will help you shortlist suitable office configurations at Ace Studio and arrange a site visit.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.0!2d77.3650!3d28.5050!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce45f95d0f0f1%3A0x1234567895!2sSector+126%2C+Noida!5e0!3m2!1sen!2sin!4v1",
    },
    {
      slug: "noida-sector-132",
      centres: 1,
      name: "Sector 132",
      type: "Managed Space",
      address: "Sector 132 Expressway Commercial Hub, Noida",
      seats: "520+ Desks",
      transit: "Noida Expressway Arterial & Sector 137 Metro",
      highlight: "Sprawling Enterprise Floors with Custom Branding",
      features: ["Dedicated Entrance", "Private Breakout Zones", "Biometric Turnstiles", "Creche Facility"],
      img: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/centres-in-noida/sector-132.webp",
      heroBanner: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-132-page/top-banner-onward-in-sector-132.webp",
      mapPopupImg: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/map-pop-ups-micro-markets-in-noida/sector-132.webp",
      gallery: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-132-page/gallery/1.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-132-page/gallery/2.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-132-page/gallery/3.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-132-page/gallery/4.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-132-page/gallery/5.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/noida/sector-132-page/gallery/6.webp",
      ],
      metaTitle: "Coworking Space in Sector 132, Noida | Office Space | Onward",
      metaDescription:
        "Explore coworking space and office space in Sector 132, Noida with Onward Workspaces. Compare workspace options, request pricing and book a site visit.",
      contactBody:
        "Ready to explore Sector 132, Noida? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
      faqs: [
        { q: "Where can I find coworking space in Sector 132?", a: "Explore Onward Workspaces options in Sector 132, Noida and ask the team to confirm current availability and the exact property address." },
        { q: "Can I rent private office space in Sector 132?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
        { q: "How much does office space cost in Sector 132?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
        { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
        { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
      ],
      centreCopy: {
        managed: {
          slug: "onward-workspaces-sector-132-noida",
          metaTitle: "Onward Workspaces Sector 132 Noida | Office Space in Sector 132, Noida",
          metaDescription:
            "Explore Onward Workspaces Sector 132 Noida in Sector 132, Noida. View workspace options, amenities and location details, and request a tailored quote or office",
          cta: "Schedule a Visit",
          h1: "Office space in Sector 132",
          body: "Explore Onward Workspaces' Custom built space in Sector 132, Noida. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "Floors 2, 3, 4, 7, 13, 14 and 15, ACE Capitol Tower 2, L-1, Noida-Greater Noida Expressway, Sector 132, Noida, Uttar Pradesh, 201304",
          connectivity: "Direct access to the Noida-Greater Noida Expressway",
          capacity: "3,300+ Seats",
          features: ["Large Team Floors", "Expressway Access", "Power Backup", "Custom Layout and IT"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506!2d77.3788333!3d28.5167237!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce9f592e07dd7%3A0xe39a6505b5353f93!2sOnward+Workspaces+-+Ace+Capitol!5e0!3m2!1sen!2sin!4v1",
        },
      },
      h1: "Office space in Sector 132",
      cardCopy: {
        managed: { title: "Custom-Built Office", subline: "3,300+ Seats" },
      },
      description:
        "Looking for coworking space in Sector 132 or a private office in Sector 132, Noida? Onward Workspaces helps growing teams assess practical workspace options in this business district. Review how many seats you need, the level of privacy you prefer and the facilities required for your day-to-day operations, then request a location-specific proposal.",
      lede: "Build your next enterprise workplace at ACE Capitol on the Noida-Greater Noida Expressway. Explore dedicated floors designed around your team's operational needs.",
      clientLogos: [
        { src: "/images/micro-market/logos/accenture-dark.png", alt: "Accenture logo", height: 26 },
        { src: "/images/micro-market/logos/opraah-dark.png", alt: "Opraah FX logo", height: 27 },
        { src: "/images/micro-market/logos/tvs-dark.png", alt: "TVS Supply Chain Solutions logo", height: 46 },
        { src: "/images/micro-market/logos/channelplay-dark.png", alt: "Channelplay logo", height: 23 },
        { src: "/images/micro-market/logos/wow-momo-dark.png", alt: "Wow! Momo logo", height: 39 },
        { src: "/images/micro-market/logos/credgenics-dark.png", alt: "Credgenics logo", height: 22 },
      ],
      clientsHeading: "Enterprises in Noida",
      clientsSubheading: "Discover the businesses that choose the Noida Expressway for their workplace.",
      groupedFaqs: [
        { category: "Workspace Options", items: [
          { q: "What types of office space in Noida Sector 132 are available?", a: "Onward Workspaces lists a managed office at ACE Capitol Tower 2 with 3,300+ seats across multiple floors. Discuss your requirements for a dedicated office and available floor configurations." },
          { q: "Can I visit the office space for rent in Noida Sector 132?", a: "Yes. Arrange a site visit to inspect the building access, available floor layouts, meeting areas and support facilities before requesting a proposal." },
        ] },
        { category: "Managed Offices", items: [
          { q: "Can enterprise teams rent dedicated floors at ACE Capitol?", a: "The centre spans multiple floors and is listed as a managed office. Share your desired floor allocation, headcount and privacy requirements so our team can assess suitable configurations." },
          { q: "Can the office layout support business expansion?", a: "The published capacity is 3,300+ seats. Discuss current and forecast headcount, layout, technology and branding needs to plan a configuration and assess future expansion options." },
          { q: "What facilities are available at the Sector 132 centre?", a: "The property lists power backup, tailored layout and IT, meeting rooms, parking, café access and housekeeping. Confirm the exact inclusions for your proposed floor and agreement." },
        ] },
        { category: "Location and Pricing", items: [
          { q: "How is the Sector 132 office connected to the expressway?", a: "ACE Capitol Tower 2 is situated on the Noida-Greater Noida Expressway corridor. The centre lists direct expressway access, making road connectivity an important consideration for corporate teams." },
          { q: "How much does office space for rent in Sector 132 Noida cost?", a: "Pricing is provided on request for dedicated managed offices. It depends on floor allocation, seating capacity, fit-out requirements and commercial terms. Ask for an itemised proposal." },
        ] },
      ],
      amenities: ["High-speed Wi-Fi", "Meeting Rooms", "Pantry and Café", "Power Backup", "IT and Housekeeping Support"],
      centresHeading: "Office Space for Rent in Noida Sector 132",
      centresSubheading: "Discover a 3,300+ seat managed office across multiple floors at ACE Capitol Tower 2, with direct expressway access and pricing on request.",
      ctaHeading: "Visit Our Noida Sector 132 Centre",
      ctaDescription: "Share your enterprise headcount, floor requirements and move-in timeline. Our team will arrange a site visit and discuss a tailored office proposal.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.5!2d77.3900!3d28.4900!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce45f95d0f0f1%3A0x1234567896!2sSector+132%2C+Noida!5e0!3m2!1sen!2sin!4v1",
    },
  ],
};

export const gurgaonCity: CityData = {
  slug: "gurgaon",
  name: "Gurgaon",
  basePath: "/gurgaon",
  heroImage: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/top-section-hero-image-managed-office-space-in-gurgaon.webp",
  whyChooseImage: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/why-choose-onward-for-your-workspace-in-gurgaon.webp",
  metaTitle: "Coworking Space in Gurgaon | Office Space | Onward",
  metaDescription:
    "Explore coworking space and office space in Gurgaon with Onward Workspaces. Compare workspace options, request pricing and book a site visit.",
  h1: "Office space in Gurgaon",
  centresHeading: "Explore Office Space Across Gurgaon",
  expect: delhiCity.expect,
  faqs: [
    { q: "Where can I find coworking space in Gurgaon?", a: "Explore Onward Workspaces options in Gurgaon and ask the team to confirm current availability and the exact property address." },
    { q: "Can I rent private office space in Gurgaon?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
    { q: "How much does office space cost in Gurgaon?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
    { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
    { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
  ],
  contactTitle: "Book a Workspace Tour or Request Pricing",
  contactHighlight: "Request Pricing",
  contactBody:
    "Ready to explore Gurgaon? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
  heroDescription:
    "Your next office should work for the people using it, not just look good in photographs. Find a workspace that fits the way your team works in Gurgaon. Onward Workspaces helps businesses explore coworking space in Gurgaon, furnished private offices and managed office solutions without the complexity of starting an office from scratch. Compare neighbourhoods, shortlist the right setting and arrange a tour before making a decision.",
  contactDescription:
    "From MG Road's commercial core to the corporate energy of Udyog Vihar and the growth corridor of Sohna Road, our Gurgaon centres put your team where the Millennium City actually does business.",
  areas: [
    {
      slug: "mg-road",
      centres: 1,
      cardHeading: "M.G. Road",
      name: "MG Road",
      type: "Managed Space",
      address: "MG Road, Sector 28, Gurgaon",
      seats: "450+ Desks",
      transit: "Direct Access from MG Road Rapid Metro Station",
      highlight: "Managed Enterprise Suites on Gurgaon's Original Commercial Spine",
      features: ["Rapid Metro Access", "Premium Reception", "24/7 Power Backup", "Cafeteria"],
      img: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/centres-in-gurgaon/mg-road.webp",
      heroBanner: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/mg-road-page/top-banner-onward-in-mg-road.webp",
      mapPopupImg: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/map-pop-ups-micro-markets-in-gurgaon/mg-road.webp",
      gallery: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/mg-road-page/gallery/1.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/mg-road-page/gallery/2.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/mg-road-page/gallery/3.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/mg-road-page/gallery/4.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/mg-road-page/gallery/5.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/mg-road-page/gallery/6.webp",
      ],
      metaTitle: "Coworking Space in Mg Road, Gurgaon | Office Space | Onward",
      metaDescription:
        "Explore coworking space and office space in Mg Road, Gurgaon with Onward Workspaces. Compare workspace options, request pricing and book a site visit.",
      contactBody:
        "Ready to explore Mg Road, Gurgaon? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
      faqs: [
        { q: "Where can I find coworking space in Mg Road?", a: "Explore Onward Workspaces options in Mg Road, Gurgaon and ask the team to confirm current availability and the exact property address." },
        { q: "Can I rent private office space in Mg Road?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
        { q: "How much does office space cost in Mg Road?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
        { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
        { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
      ],
      centreCopy: {
        managed: {
          slug: "onward-workspaces-mg-road",
          metaTitle: "Onward Workspaces MG road Gurgaon | Office Space in MG road, Gurgaon",
          metaDescription:
            "Explore Onward Workspaces MG road Gurgaon in MG road, Gurgaon. View workspace options, amenities and location details, and request a tailored quote or office",
          cta: "Schedule a Visit",
          h1: "Office space in MG road",
          body: "Explore Onward Workspaces' Custom built space in MG road, Gurgaon. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "10th Floor, CT2, Emaar MGF Capital Tower 1, Unit 10-003, Sikanderpur, Sector 26, Gurgaon, Haryana, 122002",
          connectivity: "Close to Sikanderpur Metro Station",
          capacity: "350+ Seats",
          features: ["Custom Layout and IT", "Branded Workspace", "Premium Tower Address", "Power Backup"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507!2d77.107188!3d28.481319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1ffb822e2bed%3A0x75edade0f82c126a!2sOnward+Workspaces+-+MG+Road!5e0!3m2!1sen!2sin!4v1",
          contactBody:
            "Ready to explore MG road, Gurgaon? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
          faqs: [
            { q: "Where can I find coworking space in MG road?", a: "Explore Onward Workspaces options in MG road, Gurgaon and ask the team to confirm current availability and the exact property address." },
            { q: "Can I rent private office space in MG road?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
            { q: "How much does office space cost in MG road?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
            { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
            { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
          ],
        },
      },
      h1: "Office space in MG Road",
      cardCopy: {
        managed: { title: "Custom-Built Office", subline: "350+ Seats" },
      },
      description:
        "Looking for coworking space in Mg Road or a private office in Mg Road, Gurgaon? Onward Workspaces helps growing teams assess practical workspace options in this business district. Review how many seats you need, the level of privacy you prefer and the facilities required for your day-to-day operations, then request a location-specific proposal.",
      lede: "If you are exploring coworking space in MG Road Gurgaon, consider a dedicated managed office near Sikanderpur Metro. Plan your team's workspace around your business needs.",
      clientLogos: [
        { src: "/images/micro-market/logos/clarksons-dark.png", alt: "Clarksons logo", height: 21 },
        { src: "/images/micro-market/logos/sage-dark.png", alt: "Sage logo", height: 30 },
        { src: "/images/micro-market/logos/invisalign-dark.png", alt: "Invisalign logo", height: 25 },
        { src: "/images/micro-market/logos/swish-dark.png", alt: "Swish logo", height: 23 },
        { src: "/images/micro-market/logos/bizmetric-dark.png", alt: "Bizmetric logo", height: 45 },
        { src: "/images/micro-market/logos/bluepond-dark.png", alt: "Bluepond.ai logo", height: 25 },
      ],
      clientsHeading: "Enterprises in Gurgaon",
      clientsSubheading: "Meet the businesses that choose Gurgaon as their workplace.",
      groupedFaqs: [
        { category: "Workspace Options", items: [
          { q: "Does Onward offer coworking space in MG Road Gurgaon?", a: "The MG Road property is currently listed as a dedicated managed office with 350+ seats, rather than a separate coworking centre. Share your requirements to explore the right workspace format." },
          { q: "Can I arrange a visit to the office space in MG Road Gurgaon?", a: "Yes. Arrange a visit to the Emaar MGF Capital Tower 1 office to assess the available layout, building access and facilities before requesting a proposal." },
        ] },
        { category: "Managed Offices", items: [
          { q: "Can I rent a dedicated managed office on MG Road?", a: "Onward Workspaces offers a managed office with tailored layout and IT options and branded workspace potential. Availability and terms depend on your scope and headcount." },
          { q: "Is the MG Road office suitable for a corporate headquarters?", a: "Its commercial tower location and published capacity of 350+ seats make it relevant to organisations evaluating a dedicated office. Discuss your desired layout and operational needs with our team." },
          { q: "What amenities are available at the MG Road managed office?", a: "Published facilities include power backup, internet access, bookable meeting rooms, pantry or café access and IT support. Confirm the service scope and specific plan inclusions before booking." },
        ] },
        { category: "Location and Pricing", items: [
          { q: "How close is the MG Road office to Sikanderpur Metro?", a: "The property is listed close to Sikanderpur Metro Station, in Emaar MGF Capital Tower 1, Sector 26. Ask our team for directions and exact building access instructions." },
          { q: "How much does office space for rent in MG Road Gurgaon cost?", a: "Pricing for this managed office is on request. A tailored quotation considers your team size, required fit-out, service scope and contract terms. Request a written commercial proposal." },
        ] },
      ],
      amenities: ["High-speed Wi-Fi", "Meeting Rooms", "Pantry and Café", "Power Backup", "IT and Housekeeping Support"],
      centresHeading: "Office Space for Rent in MG Road Gurgaon",
      centresSubheading: "Explore our 350+ seat managed office at Emaar MGF Capital Tower 1, near Sikanderpur Metro Station. Request pricing for your team's requirements.",
      ctaHeading: "Visit Our MG Road Centre",
      ctaDescription: "Tell us your team size, office layout needs and target move-in date. We will help you assess the MG Road office and prepare a proposal.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.0!2d77.0700!3d28.4780!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d3b0b0b0b1%3A0x1234567897!2sMG+Road%2C+Gurugram!5e0!3m2!1sen!2sin!4v1",
    },
    {
      slug: "udyog-vihar",
      centres: 1,
      cardHeading: "Udyog Vihar Phase 4",
      name: "Udyog Vihar",
      type: "Coworking",
      address: "Udyog Vihar Phase IV, Adjacent to Cyber City & NH-48, Gurgaon",
      seats: "500+ Desks",
      transit: "5 min to IndusInd Bank Cyber City Metro & NH-48",
      highlight: "Independent Enterprise Buildings & Tailored Layouts",
      features: ["Direct Airport Link (IGI 15 min)", "Dedicated Server Labs", "Custom Signage", "Cafeteria"],
      img: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/centres-in-gurgaon/udyog-vihar.webp",
      heroBanner: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/udyog-vihar-phase-4-page/top-banner-onward-in-udyog-vihar-phase-4.webp",
      mapPopupImg: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/map-pop-ups-micro-markets-in-gurgaon/udyog-vihar.webp",
      gallery: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/udyog-vihar-phase-4-page/gallery/1.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/udyog-vihar-phase-4-page/gallery/2.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/udyog-vihar-phase-4-page/gallery/3.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/udyog-vihar-phase-4-page/gallery/4.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/udyog-vihar-phase-4-page/gallery/5.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/udyog-vihar-phase-4-page/gallery/6.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/udyog-vihar-phase-4-page/gallery/7.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/udyog-vihar-phase-4-page/gallery/8.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/udyog-vihar-phase-4-page/gallery/9.webp",
      ],
      metaTitle: "Coworking Space in Udyog Vihar, Gurgaon | Office Space | Onward",
      metaDescription:
        "Explore coworking space and office space in Udyog Vihar, Gurgaon with Onward Workspaces. Compare workspace options, request pricing and book a site visit.",
      contactBody:
        "Ready to explore Udyog Vihar, Gurgaon? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
      faqs: [
        { q: "Where can I find coworking space in Udyog Vihar?", a: "Explore Onward Workspaces options in Udyog Vihar, Gurgaon and ask the team to confirm current availability and the exact property address." },
        { q: "Can I rent private office space in Udyog Vihar?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
        { q: "How much does office space cost in Udyog Vihar?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
        { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
        { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
      ],
      centreCopy: {
        coworking: {
          slug: "onward-workspaces-udyog-vihar",
          metaTitle: "Onward Workspaces Udyog Vihar Gurgaon | Office Space in Udyog Vihar Phase 4, Gurgaon",
          metaDescription:
            "Explore Onward Workspaces Udyog Vihar Gurgaon in Udyog Vihar, Gurgaon. View workspace options, amenities and location details, and request a tailored quote or office",
          h1: "Office space in Udyog Vihar",
          body: "Explore Onward Workspaces' Coworking space in Udyog Vihar, Gurgaon. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "Plot No. 27-28, Udyog Vihar Phase IV, Sector 18, Gurgaon, Haryana, 122015",
          connectivity: "Near Sector 18 and DLF Phase IV, Udyog Vihar",
          capacity: "900+ Seats",
          features: ["Power Backup", "Meeting Rooms", "Pantry and Café Area", "Parking Available"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507!2d77.076377!3d28.4935357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19003fae5d35%3A0x672d50fb2808f6bb!2sOnward+Workspaces+-+Premium+Coworking+Space+in+Gurgaon!5e0!3m2!1sen!2sin!4v1",
          price: "₹9,500/seat",
        },
      },
      h1: "Office space in Udyog Vihar",
      cardCopy: {
        coworking: { title: "Coworking Space", subline: "900+ Seats", tag: "h2" },
      },
      description:
        "Looking for coworking space in Udyog Vihar or a private office in Udyog Vihar, Gurgaon? Onward Workspaces helps growing teams assess practical workspace options in this business district. Review how many seats you need, the level of privacy you prefer and the facilities required for your day-to-day operations, then request a location-specific proposal.",
      lede: "Find a shared office space in Udyog Vihar with flexible team seating, meeting facilities and workplace support. Explore our Phase 4 centre for growing businesses.",
      clientLogos: [
        { src: "/images/micro-market/logos/clarksons-dark.png", alt: "Clarksons logo", height: 21 },
        { src: "/images/micro-market/logos/sage-dark.png", alt: "Sage logo", height: 30 },
        { src: "/images/micro-market/logos/invisalign-dark.png", alt: "Invisalign logo", height: 25 },
        { src: "/images/micro-market/logos/swish-dark.png", alt: "Swish logo", height: 23 },
        { src: "/images/micro-market/logos/bizmetric-dark.png", alt: "Bizmetric logo", height: 45 },
        { src: "/images/micro-market/logos/bluepond-dark.png", alt: "Bluepond.ai logo", height: 25 },
      ],
      clientsHeading: "Enterprises in Gurgaon",
      clientsSubheading: "Discover the businesses that work from Gurgaon.",
      groupedFaqs: [
        { category: "Coworking", items: [
          { q: "What options are available for coworking space in Udyog Vihar?", a: "Onward Workspaces operates a coworking centre with 900+ seats in Phase 4. Businesses can discuss team seating, private office needs and meeting room access based on current availability." },
          { q: "Can I visit a shared office space in Udyog Vihar before booking?", a: "Yes. Schedule a site visit to assess the available seating, privacy, meeting facilities and parking arrangements. Our team can help you compare suitable configurations." },
        ] },
        { category: "Office Space for Businesses", items: [
          { q: "Can I find private office space for rent in Udyog Vihar Gurgaon?", a: "Share your team size, privacy preferences and desired move-in date. Our team can discuss available private office and team seating options and confirm the applicable commercial terms." },
          { q: "Is Udyog Vihar Phase 4 suitable for enterprise teams?", a: "The centre has a published capacity of 900+ seats and provides facilities for team collaboration and everyday operations. Discuss your headcount and available seating allocation with our team." },
          { q: "What amenities are included at the Udyog Vihar coworking centre?", a: "Published facilities include meeting rooms, power backup, parking, high-speed internet, café access and IT assistance. Ask for the confirmed inclusions and access conditions for your plan." },
        ] },
        { category: "Location and Pricing", items: [
          { q: "Where is the Udyog Vihar coworking centre located?", a: "The centre is at Plot No. 27-28, Udyog Vihar Phase IV, Sector 18, Gurgaon. The property is listed near Sector 18 and DLF Phase IV. Request travel directions before your visit." },
          { q: "How much does office space for rent in Udyog Vihar Gurgaon cost?", a: "Coworking starts from ₹9,500 per seat. Final charges depend on seating, agreement duration, services and availability. Request an itemised quote with billing frequency and applicable taxes." },
        ] },
      ],
      amenities: ["High-speed Wi-Fi", "Meeting Rooms", "Pantry and Café", "Power Backup", "IT and Housekeeping Support"],
      centresHeading: "Office Space for Rent in Udyog Vihar Gurgaon",
      centresSubheading: "Explore our 900+ seat coworking centre in Udyog Vihar Phase 4, with meeting rooms and parking. Pricing starts from ₹9,500 per seat.",
      ctaHeading: "Visit Our Udyog Vihar Centre",
      ctaDescription: "Share your office requirements and team size. Our team will arrange a visit to the Udyog Vihar centre and help you assess workspace options.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.0!2d77.0800!3d28.4950!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d3b0b0b0b1%3A0x1234567898!2sUdyog+Vihar%2C+Gurugram!5e0!3m2!1sen!2sin!4v1",
    },
    {
      slug: "sohna-road",
      centres: 1,
      cardHeading: "Sohna Road",
      name: "Sohna Road",
      type: "Coworking",
      address: "Subhash Chowk, Sohna Road, Gurgaon",
      seats: "380+ Desks",
      transit: "Subhash Chowk Junction & Direct Elevated Corridor",
      highlight: "Flexible Team Suites with Collaborative Open Commons",
      features: ["Ample Open Parking", "Recreation Area", "Flexible Lease Terms", "High-Speed WiFi"],
      img: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/centres-in-gurgaon/sohna-road.webp",
      heroBanner: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/sohna-road-page/top-banner-onward-in-sohna-road.webp",
      mapPopupImg: "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/map-pop-ups-micro-markets-in-gurgaon/sohna-road.webp",
      gallery: [
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/sohna-road-page/gallery/1.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/sohna-road-page/gallery/2.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/sohna-road-page/gallery/3.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/sohna-road-page/gallery/4.webp",
        "https://pub-3b83e50fb69e4560821c6dd2d4c277a1.r2.dev/images/redesigned/locations/gurgaon/sohna-road-page/gallery/5.webp",
      ],
      metaTitle: "Coworking Space in Sohna Road, Gurgaon | Office Space | Onward",
      metaDescription:
        "Explore coworking space and office space in Sohna Road, Gurgaon with Onward Workspaces. Compare workspace options, request pricing and book a site visit.",
      contactBody:
        "Ready to explore Sohna Road, Gurgaon? Share your team size, budget, preferred move-in date and contact details. Onward Workspaces can help you shortlist a practical option and arrange a discussion.",
      faqs: [
        { q: "Where can I find coworking space in Sohna Road?", a: "Explore Onward Workspaces options in Sohna Road, Gurgaon and ask the team to confirm current availability and the exact property address." },
        { q: "Can I rent private office space in Sohna Road?", a: "Private office and managed office configurations may be available depending on the location and current inventory. Request a proposal for your team size." },
        { q: "How much does office space cost in Sohna Road?", a: "Pricing depends on seating, layout, contract length, amenities and availability. Request a written quotation for current rates." },
        { q: "Can I visit the workspace before booking?", a: "Yes. Submit a tour request and confirm a suitable visit time with the Onward Workspaces team." },
        { q: "What should I check before signing?", a: "Review the complete inclusions list, deposit, lock-in, notice period, access hours, connectivity and meeting room policy." },
      ],
      centreCopy: {
        coworking: {
          slug: "onward-workspaces-sohna-road",
          metaTitle: "Onward Workspaces Sohna Road Gurgaon | Office Space in Sohna Road, Gurgaon",
          metaDescription:
            "Explore Onward Workspaces Sohna Road Gurgaon in Sohna Road, Gurgaon. View workspace options, amenities and location details, and request a tailored quote or office",
          h1: "Office space in Sohna Road",
          body: "Explore Onward Workspaces' Coworking space in Sohna Road, Gurgaon. If you need an office that supports focused work, team collaboration and professional client meetings, start by sharing your headcount, preferred move-in date and desired layout. Our team can confirm available inventory, exact address, amenities and current commercial terms.",
          address: "Capital Business Park, Badshahpur, Sohna Road, Sector 48, Gurgaon, Haryana, 122018",
          connectivity: "On the Sohna Road corridor, Gurgaon",
          capacity: "700+ Seats",
          features: ["Power Backup", "Meeting Rooms", "Pantry and Café Area", "Parking Available"],
          mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509!2d77.0344655!3d28.4156817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d23776c51cacd%3A0x7077dd947071569f!2sCAPITAL+BUSINESS+PARK!5e0!3m2!1sen!2sin!4v1",
          price: "₹9,500/seat",
        },
      },
      h1: "Office space in Sohna Road",
      cardCopy: {
        coworking: { title: "Coworking Space", subline: "700+ Seats" },
      },
      description:
        "Looking for coworking space in Sohna Road or a private office in Sohna Road, Gurgaon? Onward Workspaces helps growing teams assess practical workspace options in this business district. Review how many seats you need, the level of privacy you prefer and the facilities required for your day-to-day operations, then request a location-specific proposal.",
      lede: "Explore coworking space in Sohna Road Gurgaon at Capital Business Park. Find a workspace for growing businesses and corporate teams with flexible seating and shared facilities.",
      clientLogos: [
        { src: "/images/micro-market/logos/clarksons-dark.png", alt: "Clarksons logo", height: 21 },
        { src: "/images/micro-market/logos/sage-dark.png", alt: "Sage logo", height: 30 },
        { src: "/images/micro-market/logos/invisalign-dark.png", alt: "Invisalign logo", height: 25 },
        { src: "/images/micro-market/logos/swish-dark.png", alt: "Swish logo", height: 23 },
        { src: "/images/micro-market/logos/bizmetric-dark.png", alt: "Bizmetric logo", height: 45 },
        { src: "/images/micro-market/logos/bluepond-dark.png", alt: "Bluepond.ai logo", height: 25 },
      ],
      clientsHeading: "Enterprises in Gurgaon",
      clientsSubheading: "Meet the businesses that have chosen Gurgaon for their workplace.",
      groupedFaqs: [
        { category: "Coworking", items: [
          { q: "What office space on Sohna Road does Onward offer?", a: "Onward Workspaces operates a coworking centre at Capital Business Park with 700+ seats. Discuss available team seating, private workspace requirements and shared facilities." },
          { q: "Can I visit the coworking space in Sohna Road Gurgaon before booking?", a: "Yes. Request a site visit to Capital Business Park to assess workplace layout, meeting facilities, access and parking before making your decision." },
        ] },
        { category: "Office Space for Businesses", items: [
          { q: "Can I find private office space for rent on Sohna Road Gurgaon?", a: "Share your headcount, privacy preferences and preferred move-in date. Our team can review available private office and team seating configurations and provide a tailored proposal." },
          { q: "Is the Sohna Road centre suitable for growing corporate teams?", a: "The centre has a published capacity of 700+ seats, offering a setting worth considering for growing teams. Confirm seat allocation and future expansion possibilities with our team." },
          { q: "What facilities are available at the Sohna Road workspace?", a: "The listed facilities include power backup, meeting rooms, internet access, parking, pantry and café areas, IT support and housekeeping. Confirm the exact inclusions for your preferred plan." },
        ] },
        { category: "Location and Pricing", items: [
          { q: "Where is the Sohna Road coworking centre located?", a: "The centre is at Capital Business Park, Badshahpur, Sohna Road, Sector 48, Gurgaon. Our team can share the building entrance and directions before your site visit." },
          { q: "How much does office space for rent on Sohna Road Gurgaon cost?", a: "Coworking starts from ₹9,500 per seat. Final rates depend on team size, seating configuration, service inclusions and agreement terms. Request a written quote confirming taxes and billing period." },
        ] },
      ],
      amenities: ["High-speed Wi-Fi", "Meeting Rooms", "Pantry and Café", "Power Backup", "IT and Housekeeping Support"],
      centresHeading: "Office Space for Rent on Sohna Road Gurgaon",
      centresSubheading: "Explore our 700+ seat coworking centre at Capital Business Park, Sector 48. Pricing starts from ₹9,500 per seat.",
      ctaHeading: "Visit Our Sohna Road Centre",
      ctaDescription: "Share your requirements and preferred move-in timeline. Our team will arrange a tour of Capital Business Park and discuss suitable office options.",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.0!2d77.0400!3d28.4200!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d3b0b0b0b1%3A0x1234567899!2sSohna+Road%2C+Gurugram!5e0!3m2!1sen!2sin!4v1",
    },
  ],
};

export const allCities: CityData[] = [delhiCity, noidaCity, gurgaonCity];

export function getCityBySlug(slug: string): CityData | undefined {
  return allCities.find((c) => c.slug === slug);
}
