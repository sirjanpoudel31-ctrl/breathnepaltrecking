export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  recommendedTreks: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "himalayan-trekking",
    title: "Himalayan Trekking",
    subtitle: "Private & Small-Group Mountain Journeys",
    description:
      "From gentle ridge walks above Pokhara to iconic high-altitude passes, our trekking journeys are thoughtfully paced with acclimatization and attentive local guidance.",
    highlights: [
      "Tailored daily pacing for comfort and altitude adaptation",
      "Hand-picked mountain lodges and boutique tea houses",
      "Experienced local lead guides and supportive trail crew",
    ],
    image: "/images/hero-himalayas.jpg",
    imageAlt: "Golden sunrise light over towering Himalayan snow peaks in Nepal",
    recommendedTreks: ["Everest Base Camp Trek", "Annapurna Base Camp Trek", "Mardi Himal Trek"],
  },
  {
    id: "cultural-tours",
    title: "Cultural Tours",
    subtitle: "Monasteries, Heritage Valleys & Living Traditions",
    description:
      "Immerse yourself in centuries-old Hindu and Tibetan Buddhist architecture, spiritual courtyard rituals, and artisan heritage across Kathmandu, Pokhara, and Lo Manthang.",
    highlights: [
      "Guided walks through UNESCO-listed heritage squares",
      "Private visits to mountain gompas and sacred shrines",
      "Insightful storytelling from knowledgeable local historians",
    ],
    image: "/images/trek-upper-mustang.jpg",
    imageAlt: "Ancient walled town and Tibetan Buddhist architecture in Upper Mustang, Nepal",
    recommendedTreks: ["Upper Mustang Trek", "Langtang Valley Trek"],
  },
  {
    id: "mountain-photography",
    title: "Mountain Photography",
    subtitle: "Golden-Hour Viewpoints & Ridge Ridges",
    description:
      "Timed around alpine alpenglow, drifting valley mist, and starlit high camps, crafted for photographers seeking unhurried composition time in Nepal's finest vantage points.",
    highlights: [
      "Dawn ascents to Kala Patthar, Poon Hill, and Mardi Viewpoint",
      "Flexible schedule allowing extra time for light conditions",
      "Porter support so you can carry camera gear comfortably",
    ],
    image: "/images/trek-poon-hill.jpg",
    imageAlt: "Golden sunrise illuminating Mount Dhaulagiri from Poon Hill, Nepal",
    recommendedTreks: ["Ghorepani Poon Hill Trek", "Mardi Himal Trek", "Everest Base Camp Trek"],
  },
  {
    id: "village-experiences",
    title: "Village Experiences",
    subtitle: "Authentic Nepalese Hospitality & Community Stays",
    description:
      "Slow down in terraced stone villages of Gurung, Magar, Tamang, and Sherpa communities—sharing hearth-cooked meals, mountain tea, and warm rural stories.",
    highlights: [
      "Community homestays and locally owned mountain lodges",
      "Traditional kitchen visits and seasonal harvest walks",
      "Direct economic support to mountain families",
    ],
    image: "/images/exp-cultural.jpg",
    imageAlt: "Traditional stone Gurung village of Ghandruk framed by Annapurna peaks",
    recommendedTreks: ["Ghorepani Poon Hill Trek", "Langtang Valley Trek", "Annapurna Base Camp Trek"],
  },
  {
    id: "wildlife-and-nature",
    title: "Wildlife and Nature",
    subtitle: "Rhododendron Forests, Glacial Lakes & Sanctuaries",
    description:
      "Explore Nepal's rich ecological corridors from mossy subtropical waterfalls and spring rhododendron blooms to high alpine sanctuaries of Himalayan wildlife.",
    highlights: [
      "Spring rhododendron trails in Annapurna & Langtang forests",
      "Pristine glacial lakes in Dolpo and Gokyo corridors",
      "Low-impact trail practices respecting protected habitats",
    ],
    image: "/images/exp-wildlife.jpg",
    imageAlt: "Wild blooming red rhododendrons along a misty Himalayan forest trail in Nepal",
    recommendedTreks: ["Langtang Valley Trek", "Ghorepani Poon Hill Trek"],
  },
  {
    id: "adventure-experiences",
    title: "Adventure Experiences",
    subtitle: "High Passes, Lake Kayaking & Scenic Pokhara Extensions",
    description:
      "Extend your trek with crossing remote 5,000-meter mountain passes or serene adventure moments around Pokhara's Phewa Lake and Sarangkot foothills.",
    highlights: [
      "Challenging crossings at Thorong La and Larkya La passes",
      "Curated Pokhara wellness, boating, and mountain flight add-ons",
      "Seamless logistics from arrival to farewell",
    ],
    image: "/images/trek-annapurna-circuit.jpg",
    imageAlt: "High Himalayan pass trail with prayer flags on the Annapurna Circuit",
    recommendedTreks: ["Annapurna Circuit Trek", "Manaslu Circuit Trek"],
  },
];
