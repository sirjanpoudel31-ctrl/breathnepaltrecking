export type GalleryCategory =
  | "All"
  | "Mountains"
  | "Trails"
  | "Villages & Culture"
  | "Sunrise & Lakes";

export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  alt: string;
  caption: string;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "himalayan-dawn",
    title: "Golden Alpenglow Over the High Peaks",
    location: "Himalayan Ridge, Nepal",
    category: "Sunrise & Lakes",
    image: "/images/hero-himalayas.jpg",
    alt: "Himalayan mountain scenery glowing in golden dawn sunlight above misty pine valleys",
    caption: "First light catching towering Himalayan ridges above emerald valley mist.",
  },
  {
    id: "ebc-khumbu",
    title: "Prayer Flags Above the Khumbu",
    location: "Everest Base Camp Corridor",
    category: "Mountains",
    image: "/images/trek-ebc.jpg",
    alt: "Everest Base Camp trail with colorful prayer flags and high glacier peaks",
    caption: "High-altitude trail lined with Tibetan prayer flags overlooking the Khumbu massif.",
  },
  {
    id: "annapurna-sanctuary",
    title: "Annapurna Sanctuary Amphitheater",
    location: "Annapurna Base Camp, 4,130 m",
    category: "Mountains",
    image: "/images/trek-abc.jpg",
    alt: "Annapurna mountains and Machhapuchhre glowing at dawn from Annapurna Base Camp",
    caption: "Morning reflections across the glacial basin surrounded by Annapurna and Machhapuchhre.",
  },
  {
    id: "mardi-ridge",
    title: "Mardi Himal High Ridge Above the Clouds",
    location: "Mardi Himal Trail, Annapurna",
    category: "Trails",
    image: "/images/trek-mardi-himal.jpg",
    alt: "Mardi Himal trails with sunrise light over sea of clouds and Himalayan peaks",
    caption: "Quiet ridgeline above the morning cloud sea along the Mardi Himal route.",
  },
  {
    id: "ghandruk-village",
    title: "Stone Homes of Ghandruk",
    location: "Ghandruk, Annapurna Foothills",
    category: "Villages & Culture",
    image: "/images/exp-cultural.jpg",
    alt: "Nepalese stone village of Ghandruk with mountain backdrop",
    caption: "Traditional slate-roofed Gurung village welcoming trekkers beneath Annapurna South.",
  },
  {
    id: "poon-hill-sunrise",
    title: "Sunrise Across Dhaulagiri",
    location: "Ghorepani Poon Hill, 3,210 m",
    category: "Sunrise & Lakes",
    image: "/images/trek-poon-hill.jpg",
    alt: "Mountain sunrise over Dhaulagiri seen from Poon Hill, Nepal",
    caption: "Crisp Himalayan sunrise illuminating Dhaulagiri's snow face from Poon Hill.",
  },
  {
    id: "langtang-mani",
    title: "Yaks & Mani Walls in Langtang",
    location: "Langtang Valley, 3,870 m",
    category: "Villages & Culture",
    image: "/images/trek-langtang.jpg",
    alt: "Local culture with stone mani wall, grazing yaks, and Langtang Lirung mountain",
    caption: "Carved stone mani walls and alpine pastures below Langtang Lirung.",
  },
  {
    id: "thorong-la-trekkers",
    title: "Ascending Toward High Passes",
    location: "Annapurna Circuit Trail",
    category: "Trails",
    image: "/images/trek-annapurna-circuit.jpg",
    alt: "High mountain trekking trail approaching Thorong La pass with prayer flags",
    caption: "Crossing high mountain terrain draped with vibrant prayer flags.",
  },
  {
    id: "upper-mustang-lo",
    title: "Walled Kingdom of Lo Manthang",
    location: "Upper Mustang, 3,840 m",
    category: "Villages & Culture",
    image: "/images/trek-upper-mustang.jpg",
    alt: "Ancient Tibetan-influenced mud-brick settlement in Upper Mustang, Nepal",
    caption: "Earth-toned walls and Trans-Himalayan canyons of historic Lo Manthang.",
  },
  {
    id: "manaslu-larkya",
    title: "Crossing the Larkya La Corridor",
    location: "Manaslu Circuit",
    category: "Trails",
    image: "/images/trek-manaslu.jpg",
    alt: "High alpine pass trail on the Manaslu Circuit Trek in Nepal",
    caption: "Wild glacier valleys and pristine ridges along the Manaslu Circuit.",
  },
  {
    id: "phoksundo-lake",
    title: "Turquoise Waters of Phoksundo",
    location: "Shey Phoksundo, Dolpo",
    category: "Sunrise & Lakes",
    image: "/images/dest-dolpo.jpg",
    alt: "Emerald turquoise Phoksundo Lake in Dolpo surrounded by Himalayan cliffs",
    caption: "Nepal's deepest alpine lake nestled inside Shey Phoksundo National Park.",
  },
  {
    id: "pokhara-phewa",
    title: "Morning Calm on Phewa Lake",
    location: "Pokhara, Nepal",
    category: "Sunrise & Lakes",
    image: "/images/about-pokhara.jpg",
    alt: "Pokhara Phewa Lake reflecting snow-capped Annapurna mountains at dawn",
    caption: "Our home base in Pokhara as early morning light reflects across Phewa Lake.",
  },
  {
    id: "rhododendron-trail",
    title: "Lali Gurans in Bloom",
    location: "Himalayan Forest Trail",
    category: "Trails",
    image: "/images/exp-wildlife.jpg",
    alt: "Blooming crimson rhododendron forest along Himalayan trail in Nepal",
    caption: "Nepal's national flower illuminating mossy highland forest corridors in spring.",
  },
];
