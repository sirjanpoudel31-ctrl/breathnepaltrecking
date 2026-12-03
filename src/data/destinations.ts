export interface Destination {
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  description: string;
  overview: string;
  bestSeason: string;
  elevationRange: string;
  popularRoutes: string[];
  highlights: string[];
  permitNote: string;
}

export const destinations: Destination[] = [
  {
    slug: "everest-region",
    name: "Everest Region",
    subtitle: "Khumbu Highlands & Sherpa Heartland",
    image: "/images/trek-ebc.jpg",
    imageAlt: "Prayer flags along high Himalayan trail overlooking Everest and Khumbu Glacier",
    description:
      "Walk historic Sherpa footpaths beneath four of the world's six highest peaks, passing ancient monasteries and turquoise glacial valleys.",
    overview:
      "The Khumbu (Everest) region pairs dramatic 8,000-meter glaciated amphitheaters with warm Sherpa hospitality. From Namche Bazaar's terraced amphitheater to Tengboche Monastery and Kala Patthar's panoramic ridge, every stage reveals timeless mountain heritage.",
    bestSeason: "March – May & Late September – November",
    elevationRange: "2,860 m – 5,545 m",
    popularRoutes: [
      "Everest Base Camp Trek",
      "Gokyo Lakes & Renjo La Circuit",
      "Everest Three High Passes",
      "Ama Dablam Base Camp",
    ],
    highlights: [
      "Sunrise panorama from Kala Patthar facing Mount Everest",
      "Spiritual visits to Tengboche and Pangboche monasteries",
      "Sagarmatha National Park alpine trails and suspension bridges",
    ],
    permitNote: "Requires Sagarmatha National Park Entry Permit & Khumbu Pasang Lhamu Rural Municipality Permit.",
  },
  {
    slug: "annapurna-region",
    name: "Annapurna Region",
    subtitle: "Sanctuary Peaks, Rhododendron Forests & Pokhara Gateway",
    image: "/images/trek-abc.jpg",
    imageAlt: "Sunrise over Machhapuchhre and the Annapurna Sanctuary amphitheater in Nepal",
    description:
      "Accessible directly from Pokhara, offering extraordinary diversity from lush terraced hillsides and Gurung villages to high glacial sanctuaries.",
    overview:
      "Home to Breath Nepal Trekking in Pokhara, the Annapurna Conservation Area spans subtropical bamboo groves, crimson rhododendron ridges, and dramatic 8,000-meter ice walls. Ideal for both short scenic retreats like Mardi Himal or Poon Hill and iconic circuits.",
    bestSeason: "March – May & October – December",
    elevationRange: "1,070 m – 5,416 m",
    popularRoutes: [
      "Annapurna Base Camp Trek",
      "Annapurna Circuit Trek",
      "Mardi Himal Trek",
      "Ghorepani Poon Hill Trek",
    ],
    highlights: [
      "360-degree mountain amphitheater at Annapurna Base Camp",
      "Close-up views of sacred Machhapuchhre (Fishtail Peak)",
      "Cultural stays in Ghandruk, Landruk, and Manang villages",
    ],
    permitNote: "Requires ACAP (Annapurna Conservation Area Project) Permit & TIMS registration.",
  },
  {
    slug: "langtang-region",
    name: "Langtang Region",
    subtitle: "Glacial Valleys & Tamang Mountain Heritage",
    image: "/images/trek-langtang.jpg",
    imageAlt: "Langtang Valley with stone mani walls, grazing yaks, and Langtang Lirung peak",
    description:
      "A peaceful Himalayan sanctuary north of Kathmandu featuring alpine yak pastures, Tamang stone villages, and close-up snow peaks.",
    overview:
      "Langtang Valley offers uncrowded trails lined with ancient mani walls, oak and bamboo forests, and high-altitude cheese farms at Kyanjin Gompa. It is an inspiring choice for travellers seeking tranquility and authentic Tamang culture.",
    bestSeason: "March – May & October – November",
    elevationRange: "1,460 m – 4,984 m",
    popularRoutes: [
      "Langtang Valley Trek",
      "Langtang & Gosainkunda Sacred Lakes",
      "Tamang Heritage Trail",
    ],
    highlights: [
      "Panoramic viewpoint atop Kyanjin Ri and Tserko Ri",
      "Traditional yak cheese dairy and monastery at Kyanjin Gompa",
      "Rich wildlife habitat within Langtang National Park",
    ],
    permitNote: "Requires Langtang National Park Entry Permit & TIMS registration.",
  },
  {
    slug: "manaslu-region",
    name: "Manaslu Region",
    subtitle: "Wild River Gorges & Larkya La Crossing",
    image: "/images/trek-manaslu.jpg",
    imageAlt: "High mountain trail and prayer flags on the Manaslu Circuit near Larkya La",
    description:
      "A remote, restricted-area circuit circling the world's eighth-highest mountain through Tibetan-influenced highland settlements.",
    overview:
      "Following the rushing Budhi Gandaki gorge upward into Samagaun and Samdo, the Manaslu region preserves untouched mountain architecture and serene monastery life before crossing the dramatic 5,106-meter Larkya La pass.",
    bestSeason: "March – May & September – November",
    elevationRange: "710 m – 5,106 m",
    popularRoutes: [
      "Manaslu Circuit Trek",
      "Tsum Valley Sacred Himalayan Trail",
      "Manaslu & Annapurna Combined Traverse",
    ],
    highlights: [
      "Dramatic Larkya La glacier pass crossing at 5,106 m",
      "Authentic Tibetan Buddhist culture in Samagaun and Tsum Valley",
      "Peaceful trails with lower visitor density than classic corridors",
    ],
    permitNote: "Restricted area: requires Special Manaslu Restricted Area Permit (RAP), MCAP, ACAP, and a licensed guide.",
  },
  {
    slug: "mustang-region",
    name: "Mustang Region",
    subtitle: "The Forbidden Kingdom Beyond the Himalayas",
    image: "/images/trek-upper-mustang.jpg",
    imageAlt: "Lo Manthang mud-brick walled settlement and terracotta cliffs in Upper Mustang",
    description:
      "Step into a dramatic rain-shadow desert of sculpted red canyons, sky caves, and the ancient walled capital of Lo Manthang.",
    overview:
      "Lying north of Annapurna and Dhaulagiri in the Tibetan cultural sphere, Mustang transforms expectations of Nepal. Ochre cliffs, ancient red monasteries, and high windswept plateaus make it navigable even during the summer monsoon.",
    bestSeason: "March – November (including Summer Monsoon)",
    elevationRange: "2,800 m – 4,230 m",
    popularRoutes: [
      "Upper Mustang Trek (Lo Manthang)",
      "Lower Mustang & Muktinath Trail",
      "Tiji Festival Cultural Journey",
    ],
    highlights: [
      "Exploring the medieval walled city of Lo Manthang",
      "Ancient cliff-carved sky caves at Chhoser and Chungsi",
      "Rain-shadow trekking suitability during summer months",
    ],
    permitNote: "Upper Mustang requires a Special Restricted Area Permit (RAP) & ACAP Permit with an authorized local guide.",
  },
  {
    slug: "dolpo-region",
    name: "Dolpo Region",
    subtitle: "Phoksundo Turquoise Waters & Hidden Bon Highlands",
    image: "/images/dest-dolpo.jpg",
    imageAlt: "Deep turquoise Shey-Phoksundo Lake surrounded by dramatic cliffs in Dolpo, Nepal",
    description:
      "Nepal's wildest frontier—home to jewel-toned Phoksundo Lake, ancient Bon monasteries, and timeless trans-Himalayan caravan trails.",
    overview:
      "Remote, deeply spiritual, and extraordinarily untouched, Dolpo rewards adventurous travellers with crystal alpine lakes, high mountain passes above 5,000 meters, and living Tibetan and pre-Buddhist Bon traditions.",
    bestSeason: "May – October",
    elevationRange: "2,475 m – 5,360 m",
    popularRoutes: [
      "Lower Dolpo & Phoksundo Lake Trek",
      "Upper Dolpo Shey Gompa Expedition",
      "Phoksundo Cultural Sanctuary Walk",
    ],
    highlights: [
      "Cliffside trails overlooking emerald-turquoise Phoksundo Lake",
      "Ancient Bon-Po monastery at Tshowa and Ringmo village",
      "Protected landscapes of Shey Phoksundo National Park",
    ],
    permitNote: "Requires Shey Phoksundo National Park Permit and Lower/Upper Dolpo Restricted Area Permits.",
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
