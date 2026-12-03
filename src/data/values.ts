export interface CompanyValue {
  iconName:
    | "Compass"
    | "Sparkles"
    | "HeartHandshake"
    | "Map"
    | "Leaf"
    | "Users"
    | "ShieldCheck";
  title: string;
  description: string;
}

export const companyValues: CompanyValue[] = [
  {
    iconName: "Compass",
    title: "Experienced Local Guides",
    description:
      "Trek alongside knowledgeable Nepalese mountain leaders who grew up on these trails and know the terrain, weather patterns, and regional heritage intimately.",
  },
  {
    iconName: "Sparkles",
    title: "Personalized Trekking Experiences",
    description:
      "Every itinerary is thoughtfully adapted to your pace, comfort preferences, travel dates, and interests—whether travelling solo, as a couple, or with family.",
  },
  {
    iconName: "HeartHandshake",
    title: "Authentic Nepalese Hospitality",
    description:
      "Rooted in Pokhara's welcoming spirit, we prioritize genuine warmth, attentive care, and meaningful connections with local mountain hosts.",
  },
  {
    iconName: "Map",
    title: "Carefully Planned Itineraries",
    description:
      "Balanced daily walking hours, smart acclimatization stages, and contingency planning help you enjoy every vista without unnecessary rush.",
  },
  {
    iconName: "Leaf",
    title: "Responsible & Sustainable Tourism",
    description:
      "We partner with locally owned teahouses, minimize single-use plastics, and uphold fair working standards for guides and porters.",
  },
  {
    iconName: "Users",
    title: "Customer-Focused Service",
    description:
      "From your very first WhatsApp message to airport farewell, a dedicated Pokhara-based coordinator stays reachable and responsive throughout your trip.",
  },
  {
    iconName: "ShieldCheck",
    title: "Safety-Conscious Arrangements",
    description:
      "Structured altitude monitoring, clear weather briefings, verified trail logistics, and emergency evacuation coordination guidance are built into every journey.",
  },
];

export const aboutContent = {
  story: {
    eyebrow: "Our Story",
    title: "Born in Pokhara, Guided by the Spirit of the Himalayas",
    paragraphs: [
      "Breath Nepal Trekking was founded in the lakeside city of Pokhara—the natural gateway to the Annapurna massif—with a clear purpose: to share Nepal's mountains with international guests in a way that feels deeply personal, unhurried, and respectful of the land.",
      "Rather than rushing travellers through rigid group schedules, we design curated Himalayan journeys where refined comfort, reliable logistics, and authentic Nepalese hospitality work in harmony.",
      "[Editable Company Note: Add your founder's personal story, founding year, and registration details here once confirmed by the business owner.]",
    ],
  },
  mission:
    "To craft safe, thoughtful, and deeply memorable trekking and cultural journeys across Nepal—connecting international guests with extraordinary Himalayan landscapes while empowering local mountain communities.",
  vision:
    "To stand as a trusted Pokhara-based adventure house recognized globally for refined hospitality, transparent service, and gentle stewardship of Nepal's mountain heritage.",
  sustainability: [
    "Supporting locally owned teahouses, homestays, and regional food suppliers along every trail.",
    "Encouraging refillable filtered water systems to reduce single-use plastic waste in fragile alpine valleys.",
    "Respecting fair porter load limits, proper seasonal gear, and transparent welfare practices.",
    "Briefing travellers on cultural etiquette around monasteries, mani walls, and rural villages.",
  ],
  team: [
    {
      name: "Lead Trekking Director (Editable)",
      role: "Founder & Expedition Planner — Pokhara",
      bio: "Oversees custom route curation, client communication, and trail quality standards from our Pokhara base. Update with verified name and portrait.",
    },
    {
      name: "Senior Mountain Guide Team (Editable)",
      role: "Everest, Annapurna & Manaslu Specialists",
      bio: "Dedicated Nepalese mountain guides trained in altitude awareness, navigation, and warm trail hospitality. Update with team member profiles.",
    },
    {
      name: "Guest Relations & Logistics (Editable)",
      role: "Permits, Transfers & Accommodation Care",
      bio: "Coordinates domestic flights, conservation permits, Pokhara hotel stays, and seamless pre-trek briefings.",
    },
  ],
};
