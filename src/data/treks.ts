export type DifficultyLevel = "Easy to Moderate" | "Moderate" | "Challenging";
export type DurationCategory = "Short (4–7 Days)" | "Classic (8–12 Days)" | "Expedition (13+ Days)";

export interface ItineraryDay {
  day: number;
  title: string;
  elevation: string;
  walkingHours: string;
  description: string;
}

export interface TrekPackage {
  slug: string;
  title: string;
  region:
    | "Everest Region"
    | "Annapurna Region"
    | "Langtang Region"
    | "Manaslu Region"
    | "Mustang Region";
  regionSlug: string;
  durationDays: number;
  durationLabel: string;
  durationCategory: DurationCategory;
  difficulty: DifficultyLevel;
  maxAltitude: string;
  maxAltitudeMeters: number;
  samplePriceUsd: number;
  isSamplePrice: true;
  bestSeason: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  overview: string;
  highlights: string[];
  accommodation: string;
  mealsInfo: string;
  included: string[];
  excluded: string[];
  itinerary: ItineraryDay[];
  featured?: boolean;
}

export const treks: TrekPackage[] = [
  {
    slug: "everest-base-camp-trek",
    title: "Everest Base Camp Trek",
    region: "Everest Region",
    regionSlug: "everest-region",
    durationDays: 14,
    durationLabel: "14 Days",
    durationCategory: "Expedition (13+ Days)",
    difficulty: "Challenging",
    maxAltitude: "5,545 m (Kala Patthar)",
    maxAltitudeMeters: 5545,
    samplePriceUsd: 1650,
    isSamplePrice: true,
    bestSeason: "March – May & Late September – November",
    image: "/images/trek-ebc.jpg",
    imageAlt: "Prayer flags overlooking Khumbu glacier and Everest massif on the Everest Base Camp Trek",
    shortDescription:
      "Follow the legendary Sherpa trail from Lukla through Namche Bazaar and Tengboche Monastery to Everest Base Camp and Kala Patthar.",
    overview:
      "An iconic Himalayan journey into the heart of the Khumbu. Thoughtfully paced with dedicated acclimatization days in Namche Bazaar and Dingboche, this itinerary balances classic alpine adventure with comfortable mountain lodges and attentive local guidance.",
    highlights: [
      "Scenic mountain flight into Lukla and trek along the Dudh Koshi gorge",
      "Two acclimatization days in Namche Bazaar and Dingboche for safe altitude adaptation",
      "Visit sacred Tengboche Monastery beneath Ama Dablam",
      "Stand at Everest Base Camp (5,364 m) and greet sunrise from Kala Patthar (5,545 m)",
    ],
    accommodation:
      "Boutique hotel stays in Kathmandu (editable tier) and carefully selected mountain teahouses/lodges along the Khumbu trail with twin-share rooms and warm dining lounges.",
    mealsInfo: "Full board (breakfast, lunch, and dinner) during the trek; breakfast in Kathmandu.",
    included: [
      "Airport transfers and private ground transport in Nepal",
      "Kathmandu – Lukla – Kathmandu round-trip domestic flights (or Ramechhap seasonal transfer)",
      "Licensed English-speaking Nepalese trekking guide and supportive porter service",
      "Sagarmatha National Park Entry Permit and Khumbu Pasang Lhamu Rural Municipality Permit",
      "Standard teahouse accommodation and three freshly prepared meals daily on the trail",
      "First-aid medical kit and pulse oximeter altitude checks",
    ],
    excluded: [
      "International airfare and Nepal entry visa fees",
      "Comprehensive travel & high-altitude helicopter evacuation insurance (mandatory)",
      "Personal trekking gear, cold-weather sleeping bag, and down jacket",
      "Hot showers, Wi-Fi, device charging, bottled drinks, and bar bills in teahouses",
      "Tips and gratuities for guide and porter team (at guest discretion)",
    ],
    itinerary: [
      { day: 1, title: "Arrival in Kathmandu & Trip Briefing", elevation: "1,400 m", walkingHours: "Transfer", description: "Warm welcome at Tribhuvan International Airport, hotel transfer, and gear & route briefing." },
      { day: 2, title: "Fly to Lukla & Trek to Phakding", elevation: "2,610 m", walkingHours: "3–4 hrs", description: "Dramatic Himalayan flight to Lukla followed by an easy pine-forested walk along the Dudh Koshi river." },
      { day: 3, title: "Phakding to Namche Bazaar", elevation: "3,440 m", walkingHours: "5–6 hrs", description: "Cross high suspension bridges draped with prayer flags and climb steadily to the bustling Sherpa capital." },
      { day: 4, title: "Acclimatization Day in Namche Bazaar", elevation: "3,880 m (hike)", walkingHours: "3–4 hrs", description: "Morning ridge hike toward Hotel Everest View for sweeping vistas of Everest, Lhotse, and Ama Dablam." },
      { day: 5, title: "Namche Bazaar to Tengboche", elevation: "3,860 m", walkingHours: "5 hrs", description: "Contour high above the Imja Khola valley before ascending to the historic Tengboche Monastery ridge." },
      { day: 6, title: "Tengboche to Dingboche", elevation: "4,410 m", walkingHours: "5–6 hrs", description: "Pass Pangboche village and cross alpine pastures as trees give way to open Himalayan scrub." },
      { day: 7, title: "Acclimatization Day in Dingboche", elevation: "5,083 m (hike)", walkingHours: "3–4 hrs", description: "Optional hike up Nangkartshang Peak overlooking Makalu and Island Peak." },
      { day: 8, title: "Dingboche to Lobuche", elevation: "4,940 m", walkingHours: "5 hrs", description: "Walk past Thukla pass memorials with crisp views of Pumori and Nuptse." },
      { day: 9, title: "Lobuche to Gorak Shep & Everest Base Camp", elevation: "5,364 m", walkingHours: "7–8 hrs", description: "Follow the Khumbu Glacier moraine to Gorak Shep and onward to Everest Base Camp before returning to sleep." },
      { day: 10, title: "Sunrise at Kala Patthar & Descend to Pheriche", elevation: "5,545 m / 4,371 m", walkingHours: "6–7 hrs", description: "Early climb for golden sunrise across Mount Everest's summit pyramid, then descend to Pheriche." },
      { day: 11, title: "Pheriche to Namche Bazaar", elevation: "3,440 m", walkingHours: "6–7 hrs", description: "Retrace paths through Pangboche and Tengboche into thicker, oxygen-rich alpine air." },
      { day: 12, title: "Namche Bazaar to Lukla", elevation: "2,860 m", walkingHours: "6–7 hrs", description: "Final day crossing the Hillary Suspension Bridge back to Lukla for a celebratory farewell dinner." },
      { day: 13, title: "Flight Back to Kathmandu", elevation: "1,400 m", walkingHours: "Flight", description: "Morning return flight and free afternoon for rest or heritage exploration." },
      { day: 14, title: "International Departure", elevation: "1,400 m", walkingHours: "Transfer", description: "Private airport transfer aligned with your onward flight schedule." },
    ],
    featured: true,
  },
  {
    slug: "annapurna-base-camp-trek",
    title: "Annapurna Base Camp Trek",
    region: "Annapurna Region",
    regionSlug: "annapurna-region",
    durationDays: 11,
    durationLabel: "11 Days",
    durationCategory: "Classic (8–12 Days)",
    difficulty: "Moderate",
    maxAltitude: "4,130 m (Annapurna Base Camp)",
    maxAltitudeMeters: 4130,
    samplePriceUsd: 980,
    isSamplePrice: true,
    bestSeason: "March – May & October – December",
    image: "/images/trek-abc.jpg",
    imageAlt: "Annapurna Sanctuary glacial amphitheater and Machhapuchhre peak at sunrise",
    shortDescription:
      "Journey directly from Pokhara through lush Gurung terraces and bamboo gorges into the breathtaking 360° amphitheater of the Annapurna Sanctuary.",
    overview:
      "Starting conveniently from our home base in Pokhara, the Annapurna Base Camp (ABC) trek blends rich cultural immersion in Ghandruk and Chhomrong with dramatic glacial scenery. You sleep at 4,130 meters encircled by towering 7,000- and 8,000-meter snow walls.",
    highlights: [
      "Seamless departure from Pokhara with scenic drive to the trailhead",
      "Traditional hospitality in stone-built Gurung villages including Ghandruk & Chhomrong",
      "Soak in natural riverside hot springs at Jhinu Danda on the descent",
      "360-degree sunrise panorama inside the Annapurna Sanctuary at 4,130 m",
    ],
    accommodation:
      "Hand-picked Pokhara lakeside boutique hotel (before/after trek) and cozy mountain teahouses in the Annapurna Sanctuary corridor.",
    mealsInfo: "Daily breakfast, lunch, and dinner during the trek; breakfast at your Pokhara hotel.",
    included: [
      "Pokhara hotel nights (editable) and private trailhead jeep/car transfers",
      "Annapurna Conservation Area Project (ACAP) Permit and TIMS card",
      "Experienced Pokhara-based trekking guide and porter service",
      "All teahouse accommodation and full-board trekking meals",
      "First-aid medical kit and pre-trek briefing in Pokhara",
    ],
    excluded: [
      "Kathmandu–Pokhara transport or domestic flights (can be added upon request)",
      "Personal travel & mountain evacuation insurance",
      "Personal gear, laundry, hot showers, Wi-Fi, and beverages",
      "Guide and porter gratuities",
    ],
    itinerary: [
      { day: 1, title: "Arrival & Briefing in Pokhara", elevation: "820 m", walkingHours: "Transfer", description: "Check in by Phewa Lake, meet your guide, and prepare gear in Pokhara." },
      { day: 2, title: "Drive to Nayapul & Trek to Ulleri / Ghandruk", elevation: "1,940 m", walkingHours: "4–5 hrs", description: "Scenic drive along foothills and climb past terraced farms into Gurung heartland." },
      { day: 3, title: "Trek to Chhomrong", elevation: "2,170 m", walkingHours: "5–6 hrs", description: "Traverse ridgelines overlooking Annapurna South and Hiunchuli into the charming village of Chhomrong." },
      { day: 4, title: "Chhomrong to Bamboo / Dovan", elevation: "2,600 m", walkingHours: "5–6 hrs", description: "Descend stone steps to Chhomrong Khola before ascending into cool bamboo and oak forests." },
      { day: 5, title: "Dovan to Deurali", elevation: "3,230 m", walkingHours: "5 hrs", description: "Pass Hinku Cave and cascading waterfalls as the Modi Khola valley narrows beneath steep cliffs." },
      { day: 6, title: "Deurali to Machhapuchhre & Annapurna Base Camp", elevation: "4,130 m", walkingHours: "5 hrs", description: "Enter the sacred Annapurna Sanctuary gates and reach Base Camp for unforgettable sunset light." },
      { day: 7, title: "Sunrise at ABC & Descend to Bamboo", elevation: "2,310 m", walkingHours: "6–7 hrs", description: "Witness golden morning glow on Annapurna I before descending steadily down the valley." },
      { day: 8, title: "Bamboo to Jhinu Danda (Hot Springs)", elevation: "1,780 m", walkingHours: "5 hrs", description: "Return via Chhomrong and unwind in natural stone hot pools beside the Modi River." },
      { day: 9, title: "Jhinu Danda to Siwai & Drive to Pokhara", elevation: "820 m", walkingHours: "3 hrs walk + drive", description: "Gentle valley walk out to the trailhead followed by private transfer to lakeside Pokhara." },
      { day: 10, title: "Leisure & Sightseeing Day in Pokhara", elevation: "820 m", walkingHours: "Optional", description: "Enjoy Phewa Lake boating, Peace Pagoda views, or lakeside relaxation." },
      { day: 11, title: "Onward Departure", elevation: "820 m", walkingHours: "Transfer", description: "Transfer to Pokhara Airport or onward transport to Kathmandu." },
    ],
    featured: true,
  },
  {
    slug: "annapurna-circuit-trek",
    title: "Annapurna Circuit Trek",
    region: "Annapurna Region",
    regionSlug: "annapurna-region",
    durationDays: 14,
    durationLabel: "14 Days",
    durationCategory: "Expedition (13+ Days)",
    difficulty: "Challenging",
    maxAltitude: "5,416 m (Thorong La Pass)",
    maxAltitudeMeters: 5416,
    samplePriceUsd: 1350,
    isSamplePrice: true,
    bestSeason: "March – May & October – November",
    image: "/images/trek-annapurna-circuit.jpg",
    imageAlt: "High Himalayan trail with prayer flags approaching Thorong La Pass on the Annapurna Circuit",
    shortDescription:
      "Cross dramatic climatic zones from subtropical Marshyangdi waterfalls and Tibetan-style Manang valleys over the 5,416 m Thorong La Pass.",
    overview:
      "One of the world's premier high-mountain traverses. Leaving behind river canyons and rice paddies, the trail ascends into the arid trans-Himalayan plateau of Manang before crossing Thorong La Pass and descending into sacred Muktinath and Pokhara.",
    highlights: [
      "Complete high-altitude traverse across Thorong La Pass (5,416 m)",
      "Acclimatization stay in historic Manang with Ice Lake or Gangapurna views",
      "Experience contrasting Hindu and Tibetan Buddhist mountain cultures",
      "Visit the revered pilgrimage shrine of Muktinath and return to Pokhara",
    ],
    accommodation:
      "Comfortable local teahouses throughout the Marshyangdi and Kali Gandaki valleys, plus boutique hotel stays in Kathmandu and Pokhara.",
    mealsInfo: "All meals on the trail; breakfast in city hotels.",
    included: [
      "Private ground transportation and scenic mountain transfers",
      "ACAP Permit and TIMS registration",
      "Experienced high-pass trekking guide and porter support",
      "Teahouse lodging and daily trail meals",
      "First-aid medical kit and daily altitude oxygen checks",
    ],
    excluded: [
      "International flights, visa, and mandatory high-altitude insurance",
      "Personal gear, extra snacks, hot showers, and charging fees",
      "Gratuities for guide and porter crew",
    ],
    itinerary: [
      { day: 1, title: "Kathmandu Arrival & Briefing", elevation: "1,400 m", walkingHours: "Transfer", description: "Arrival transfer and itinerary orientation." },
      { day: 2, title: "Drive to Dharapani / Chame", elevation: "2,670 m", walkingHours: "7–8 hrs drive", description: "Overland mountain journey entering the Marshyangdi gorge." },
      { day: 3, title: "Chame to Upper Pisang", elevation: "3,300 m", walkingHours: "5–6 hrs", description: "Walk through fragrant pine forests with dramatic views of Paungda Danda rock face." },
      { day: 4, title: "Upper Pisang to Manang via Ngawal", elevation: "3,540 m", walkingHours: "6–7 hrs", description: "Take the scenic high ridge via Ghyaru and Ngawal facing Annapurna II and III." },
      { day: 5, title: "Acclimatization Day in Manang", elevation: "3,540 m", walkingHours: "3–4 hrs", description: "Hike to Chongkor viewpoint or Gangapurna glacier lake and attend altitude briefing." },
      { day: 6, title: "Manang to Yak Kharka", elevation: "4,050 m", walkingHours: "4–5 hrs", description: "Climb gently across alpine tundra pastures where yaks and blue sheep graze." },
      { day: 7, title: "Yak Kharka to Thorong Phedi / High Camp", elevation: "4,525 m", walkingHours: "4 hrs", description: "Short, steady approach beneath towering glacier walls in preparation for pass day." },
      { day: 8, title: "Cross Thorong La Pass to Muktinath", elevation: "5,416 m / 3,800 m", walkingHours: "8–9 hrs", description: "Pre-dawn ascent to prayer-flag-draped Thorong La followed by sweeping descent to Muktinath." },
      { day: 9, title: "Muktinath to Jomsom / Marpha", elevation: "2,670 m", walkingHours: "5 hrs", description: "Walk through wind-carved Mustang terrain to apple-orchard village Marpha." },
      { day: 10, title: "Drive or Fly to Pokhara", elevation: "820 m", walkingHours: "Scenic travel", description: "Journey down the deepest Kali Gandaki gorge back to lakeside Pokhara." },
      { day: 11, title: "Pokhara Relaxation Day", elevation: "820 m", walkingHours: "Leisure", description: "Recover by Phewa Lake with optional spa or local cultural excursions." },
      { day: 12, title: "Pokhara to Kathmandu", elevation: "1,400 m", walkingHours: "Flight / Drive", description: "Return overland or by short domestic flight to Kathmandu." },
      { day: 13, title: "Kathmandu Heritage Leisure", elevation: "1,400 m", walkingHours: "Optional", description: "Explore Patan, Boudhanath, or farewell dinner." },
      { day: 14, title: "Departure", elevation: "1,400 m", walkingHours: "Transfer", description: "Airport drop-off for your journey home." },
    ],
  },
  {
    slug: "mardi-himal-trek",
    title: "Mardi Himal Trek",
    region: "Annapurna Region",
    regionSlug: "annapurna-region",
    durationDays: 6,
    durationLabel: "6 Days",
    durationCategory: "Short (4–7 Days)",
    difficulty: "Moderate",
    maxAltitude: "4,500 m (Mardi Himal Base Camp)",
    maxAltitudeMeters: 4500,
    samplePriceUsd: 590,
    isSamplePrice: true,
    bestSeason: "March – May & September – December",
    image: "/images/trek-mardi-himal.jpg",
    imageAlt: "Sunrise along the Mardi Himal ridge facing Machhapuchhre peak above clouds",
    shortDescription:
      "A boutique hidden-gem ridge walk right above Pokhara—gliding through mossy oak and rhododendron forests to dramatic views of Machhapuchhre.",
    overview:
      "Celebrated as one of Nepal's most rewarding short treks, Mardi Himal climbs straight from Pokhara's backyard onto a dramatic high ridge overlooking the entire Annapurna Sanctuary and sacred Fishtail mountain.",
    highlights: [
      "Intimate, less-crowded alpine ridge trail starting near Pokhara",
      "Magical forest canopy of rhododendron, oak, and cloud forest",
      "Up-close panoramic sunrise facing Machhapuchhre (6,993 m) and Annapurna South",
      "Ideal duration for couples, photographers, and time-conscious travellers",
    ],
    accommodation:
      "Welcoming mountain teahouses in Forest Camp, Low Camp, and High Camp, plus Pokhara lakeside hotel options.",
    mealsInfo: "Breakfast, lunch, and dinner throughout the trekking days.",
    included: [
      "Private vehicle transfers between Pokhara and trailheads (Kande / Siding)",
      "ACAP Permit and TIMS card",
      "Pokhara-based licensed guide and optional porter assistance",
      "Teahouse lodging and three meals daily on trek",
    ],
    excluded: [
      "Pokhara hotel nights (available as customizable add-on)",
      "Travel insurance, personal trekking equipment, hot showers, and drinks",
      "Guide and porter gratuities",
    ],
    itinerary: [
      { day: 1, title: "Drive Pokhara to Kande & Trek to Deurali", elevation: "2,100 m", walkingHours: "4–5 hrs", description: "Short drive from Pokhara and ridge walk through Australian Camp toward peaceful Deurali." },
      { day: 2, title: "Deurali to Forest Camp", elevation: "2,550 m", walkingHours: "5 hrs", description: "Follow tranquil rhododendron and moss-draped birch corridors away from busy highways." },
      { day: 3, title: "Forest Camp to High Camp", elevation: "3,550 m", walkingHours: "5–6 hrs", description: "Emerge above the treeline onto open alpine grass ridges facing Machhapuchhre." },
      { day: 4, title: "Mardi Himal Viewpoint / Base Camp & Descend to Low Camp", elevation: "4,500 m / 2,970 m", walkingHours: "7 hrs", description: "Pre-dawn ridge walk to Upper Viewpoint & Base Camp for jaw-dropping Himalayan light, then descend." },
      { day: 5, title: "Low Camp to Siding Village & Drive to Pokhara", elevation: "820 m", walkingHours: "4 hrs walk + drive", description: "Descend via warm riverside village of Siding and return to Pokhara by afternoon." },
      { day: 6, title: "Pokhara Leisure or Onward Departure", elevation: "820 m", walkingHours: "Flexible", description: "Morning lakeside breakfast and onward travel assistance." },
    ],
    featured: true,
  },
  {
    slug: "ghorepani-poon-hill-trek",
    title: "Ghorepani Poon Hill Trek",
    region: "Annapurna Region",
    regionSlug: "annapurna-region",
    durationDays: 5,
    durationLabel: "5 Days",
    durationCategory: "Short (4–7 Days)",
    difficulty: "Easy to Moderate",
    maxAltitude: "3,210 m (Poon Hill)",
    maxAltitudeMeters: 3210,
    samplePriceUsd: 495,
    isSamplePrice: true,
    bestSeason: "February – May & September – December",
    image: "/images/trek-poon-hill.jpg",
    imageAlt: "Golden sunrise illuminating Dhaulagiri massif seen from Ghorepani Poon Hill",
    shortDescription:
      "The quintessential introductory Himalayan trek—blooming rhododendrons, charming Magar and Gurung villages, and iconic sunrise over Dhaulagiri and Annapurna.",
    overview:
      "Perfect for families, first-time trekkers, and travellers seeking luxury-paced mountain scenery without extreme altitude. Departing Pokhara, every day pairs gentle stone pathways with warm mountain hospitality and world-class panoramic viewpoints.",
    highlights: [
      "Famous sunrise panorama across Dhaulagiri (8,167 m) and Annapurna I (8,091 m)",
      "Vibrant crimson rhododendron forests in spring (March–April)",
      "Cultural stays in Tikhedhunga, Ghorepani, Tadapani, and Ghandruk",
      "Comfortable maximum altitude (3,210 m) suitable for families and beginners",
    ],
    accommodation:
      "Well-appointed mountain lodges with attached bathroom options available in key villages along the Ghorepani–Ghandruk circuit.",
    mealsInfo: "All freshly prepared meals (breakfast, lunch, dinner) included during the trek.",
    included: [
      "Private Pokhara – trailhead – Pokhara transfers",
      "ACAP Permit and TIMS card",
      "Friendly local trekking guide and porter support",
      "Mountain lodge accommodation and full-board meals on trail",
    ],
    excluded: [
      "Travel insurance, personal gear, and city accommodation before/after trek",
      "Hot showers, Wi-Fi, beverages, and gratuities",
    ],
    itinerary: [
      { day: 1, title: "Drive Pokhara to Nayapul & Trek to Ulleri", elevation: "1,960 m", walkingHours: "4–5 hrs", description: "Scenic foothills drive and steady staircase climb to panoramic Ulleri village." },
      { day: 2, title: "Ulleri to Ghorepani", elevation: "2,874 m", walkingHours: "4–5 hrs", description: "Ascend through shaded oak and rhododendron woodlands to lively Magar village of Ghorepani." },
      { day: 3, title: "Sunrise at Poon Hill & Trek to Tadapani", elevation: "3,210 m / 2,630 m", walkingHours: "6 hrs", description: "Early climb to Poon Hill tower for golden light on 20+ peaks, then ridge walk to Tadapani." },
      { day: 4, title: "Tadapani to Ghandruk", elevation: "1,940 m", walkingHours: "3–4 hrs", description: "Leisurely forest descent into historic Ghandruk village with Gurung cultural museum visit." },
      { day: 5, title: "Ghandruk to Nayapul & Drive to Pokhara", elevation: "820 m", walkingHours: "3 hrs walk + drive", description: "Gentle valley walk out to the road and private return to Pokhara." },
    ],
    featured: true,
  },
  {
    slug: "langtang-valley-trek",
    title: "Langtang Valley Trek",
    region: "Langtang Region",
    regionSlug: "langtang-region",
    durationDays: 9,
    durationLabel: "9 Days",
    durationCategory: "Classic (8–12 Days)",
    difficulty: "Moderate",
    maxAltitude: "4,984 m (Tserko Ri) / 3,870 m (Kyanjin Gompa)",
    maxAltitudeMeters: 4984,
    samplePriceUsd: 860,
    isSamplePrice: true,
    bestSeason: "March – May & October – November",
    image: "/images/trek-langtang.jpg",
    imageAlt: "Langtang Valley trail with stone mani walls, grazing yaks, and Langtang Lirung snow peak",
    shortDescription:
      "Uncrowded glacial valley just north of Kathmandu—weaving past bamboo forests, Tamang stone settlements, yak pastures, and Kyanjin Gompa.",
    overview:
      "Known as the Valley of Glaciers, Langtang delivers soaring 7,000-meter mountain walls within a compact 9-day itinerary without needing domestic mountain flights. Guests experience warm Tamang hospitality, alpine cheese dairies, and rewarding day hikes from Kyanjin Gompa.",
    highlights: [
      "No domestic flight required—overland scenic access from Kathmandu",
      "Explore Tamang cultural villages, prayer wheels, and historic Kyanjin Gompa",
      "Optional panoramic summit hike to Kyanjin Ri (4,773 m) or Tserko Ri (4,984 m)",
      "Serene trails surrounded by Langtang Lirung and Dorje Lakpa",
    ],
    accommodation:
      "Community-run mountain teahouses in Lama Hotel, Langtang Village, and Kyanjin Gompa.",
    mealsInfo: "Full board during trek days; breakfast in Kathmandu.",
    included: [
      "Private vehicle transfer Kathmandu – Syabrubesi – Kathmandu",
      "Langtang National Park Entry Permit and TIMS card",
      "Licensed mountain guide and porter service",
      "Teahouse lodging and daily meals during trek",
    ],
    excluded: [
      "Kathmandu hotel nights, international flights, and travel insurance",
      "Personal gear, drinks, snacks, Wi-Fi, and tips",
    ],
    itinerary: [
      { day: 1, title: "Drive Kathmandu to Syabrubesi", elevation: "1,550 m", walkingHours: "6–7 hrs drive", description: "Mountain highway drive past terraced Trishuli valleys to the Langtang gateway." },
      { day: 2, title: "Syabrubesi to Lama Hotel", elevation: "2,470 m", walkingHours: "5–6 hrs", description: "Follow the rushing Langtang Khola through bamboo and oak forests." },
      { day: 3, title: "Lama Hotel to Langtang Village", elevation: "3,430 m", walkingHours: "5–6 hrs", description: "Emerge into wide alpine meadows with first dramatic sightings of Langtang Lirung." },
      { day: 4, title: "Langtang Village to Kyanjin Gompa", elevation: "3,870 m", walkingHours: "3–4 hrs", description: "Pass ancient mani walls and yak pastures to reach the spiritual sanctuary of Kyanjin." },
      { day: 5, title: "Explore Kyanjin Ri or Tserko Ri", elevation: "4,773 m – 4,984 m", walkingHours: "5–7 hrs", description: "Climb for 360-degree glacier views and visit the local yak cheese factory." },
      { day: 6, title: "Kyanjin Gompa to Lama Hotel", elevation: "2,470 m", walkingHours: "6 hrs", description: "Unhurried descent back down the glacial river valley." },
      { day: 7, title: "Lama Hotel to Syabrubesi", elevation: "1,550 m", walkingHours: "5 hrs", description: "Walk beneath forest canopy back to Syabrubesi." },
      { day: 8, title: "Drive Back to Kathmandu", elevation: "1,400 m", walkingHours: "6–7 hrs drive", description: "Return to Kathmandu with evening free for dining." },
      { day: 9, title: "Departure Day", elevation: "1,400 m", walkingHours: "Transfer", description: "Airport transfer for onward travel." },
    ],
  },
  {
    slug: "manaslu-circuit-trek",
    title: "Manaslu Circuit Trek",
    region: "Manaslu Region",
    regionSlug: "manaslu-region",
    durationDays: 15,
    durationLabel: "15 Days",
    durationCategory: "Expedition (13+ Days)",
    difficulty: "Challenging",
    maxAltitude: "5,106 m (Larkya La Pass)",
    maxAltitudeMeters: 5106,
    samplePriceUsd: 1520,
    isSamplePrice: true,
    bestSeason: "March – May & September – November",
    image: "/images/trek-manaslu.jpg",
    imageAlt: "Prayer flags along high alpine pass on the Manaslu Circuit Trek",
    shortDescription:
      "A wild, restricted-area Himalayan circuit wrapping around the world's eighth-highest peak via Samagaun and the thrilling 5,106 m Larkya La Pass.",
    overview:
      "For travellers craving untamed mountain drama and deep Tibetan Buddhist heritage away from heavy foot traffic, the Manaslu Circuit is unmatched. Follow emerald Budhi Gandaki gorges upward to alpine Samagaun before crossing Larkya La into the Annapurna side.",
    highlights: [
      "Restricted-area permit corridor offering tranquil, authentic trail atmosphere",
      "Explore highland Tibetan-rooted villages of Lho, Samagaun, and Samdo",
      "Optional acclimatization hike to Manaslu Base Camp or Birendra Glacial Lake",
      "Cross dramatic snow-rimmed Larkya La Pass (5,106 m) into Bhimthang",
    ],
    accommodation:
      "Traditional mountain teahouses in remote Budhi Gandaki settlements and hotel stays in Kathmandu/Pokhara.",
    mealsInfo: "All daily meals on trek; breakfast in city hotels.",
    included: [
      "Special Manaslu Restricted Area Permit (RAP), MCAP, and ACAP permits",
      "Private jeep transfers to Machha Khola and return from Dharapani/Besisahar",
      "Government-authorized restricted-area guide and porter support",
      "All teahouse accommodation and trail meals",
    ],
    excluded: [
      "International flights, Nepal visa, and mandatory high-altitude rescue insurance",
      "Personal trekking kit, drinks, Wi-Fi, charging, and tips",
    ],
    itinerary: [
      { day: 1, title: "Arrival & Permit Processing in Kathmandu", elevation: "1,400 m", walkingHours: "Preparation", description: "Meet your expedition leader and finalize restricted-area permit paperwork." },
      { day: 2, title: "Drive to Machha Khola", elevation: "930 m", walkingHours: "7–8 hrs drive", description: "Scenic drive along foothills into the Budhi Gandaki river valley." },
      { day: 3, title: "Machha Khola to Jagat", elevation: "1,340 m", walkingHours: "6 hrs", description: "Cross suspension bridges and warm riverside cliffs to stone-paved Jagat checkpoint." },
      { day: 4, title: "Jagat to Deng", elevation: "1,860 m", walkingHours: "6–7 hrs", description: "Enter deep bamboo gorges as Buddhist chortens begin appearing." },
      { day: 5, title: "Deng to Namrung", elevation: "2,630 m", walkingHours: "6 hrs", description: "Climb steadily into pine country with views of Sringi Himal." },
      { day: 6, title: "Namrung to Lho & Shyala", elevation: "3,500 m", walkingHours: "5–6 hrs", description: "Dramatic first close-up sunrise views of Mount Manaslu from Lho monastery." },
      { day: 7, title: "Shyala to Samagaun", elevation: "3,530 m", walkingHours: "3–4 hrs", description: "Walk across wide high pastures beneath Pungyen glacier to historic Samagaun." },
      { day: 8, title: "Acclimatization Day in Samagaun", elevation: "3,530 m", walkingHours: "4–5 hrs", description: "Hike to serene Birendra Lake or Pungyen Gompa for mountain panoramas." },
      { day: 9, title: "Samagaun to Samdo", elevation: "3,875 m", walkingHours: "4 hrs", description: "Short walk along yak trails near the Tibetan borderlands." },
      { day: 10, title: "Samdo to Dharamsala (Larkya Phedi)", elevation: "4,460 m", walkingHours: "4 hrs", description: "Cross wooden bridges and climb quietly toward high staging camp." },
      { day: 11, title: "Cross Larkya La Pass to Bhimthang", elevation: "5,106 m / 3,720 m", walkingHours: "8–9 hrs", description: "Cross glacial moraine over Larkya La with unforgettable views of Himlung and Cheo Himal." },
      { day: 12, title: "Bhimthang to Tilije / Dharapani", elevation: "1,960 m", walkingHours: "6–7 hrs", description: "Descend through pine valleys to join the Marsyangdi gorge." },
      { day: 13, title: "Drive to Pokhara or Kathmandu", elevation: "820 m", walkingHours: "6–7 hrs drive", description: "Comfortable overland exit back to lakeside Pokhara or Kathmandu." },
      { day: 14, title: "Buffer & Leisure Day", elevation: "820 m", walkingHours: "Leisure", description: "Rest day protecting against mountain weather delays." },
      { day: 15, title: "Departure", elevation: "1,400 m", walkingHours: "Transfer", description: "Private airport transfer." },
    ],
  },
  {
    slug: "upper-mustang-trek",
    title: "Upper Mustang Trek",
    region: "Mustang Region",
    regionSlug: "mustang-region",
    durationDays: 14,
    durationLabel: "14 Days",
    durationCategory: "Expedition (13+ Days)",
    difficulty: "Moderate",
    maxAltitude: "4,230 m (Marang La / Lo Pass)",
    maxAltitudeMeters: 4230,
    samplePriceUsd: 1890,
    isSamplePrice: true,
    bestSeason: "March – November (Ideal even during Summer Monsoon)",
    image: "/images/trek-upper-mustang.jpg",
    imageAlt: "Ancient walled capital of Lo Manthang against dramatic ochre cliffs in Upper Mustang",
    shortDescription:
      "Venture into the ancient Forbidden Kingdom of Lo—a rain-shadow desert of sculpted red canyons, cliff monasteries, and medieval Lo Manthang.",
    overview:
      "Sitting in the Himalayan rain shadow north of Annapurna, Upper Mustang feels like another world. Wind-sculpted terracotta cliffs, centuries-old red monasteries, ancient sky caves, and the walled capital of Lo Manthang make this Nepal's ultimate cultural-luxury expedition.",
    highlights: [
      "Explore the historic mud-walled kingdom of Lo Manthang",
      "Visit ancient red gompas (Thubchen, Jampa) and cliff-carved Chhoser caves",
      "Trek comfortably even during June–August monsoon months in the rain shadow",
      "Scenic Pokhara – Jomsom mountain flight gateway",
    ],
    accommodation:
      "Boutique teahouses and heritage lodges in Kagbeni, Charang, and Lo Manthang, plus Pokhara lakeside hotel stays.",
    mealsInfo: "All meals on the trek; breakfast in Pokhara and Kathmandu.",
    included: [
      "Upper Mustang Special Restricted Area Permit (RAP) and ACAP Permit",
      "Pokhara – Jomsom – Pokhara flights (or private 4WD overland option)",
      "Licensed Mustang cultural & trekking guide plus porter support",
      "Mountain lodge accommodation and full-board meals on trail",
    ],
    excluded: [
      "International flights, Nepal visa, and travel insurance",
      "Personal gear, cultural monument entry tips, beverages, and gratuities",
    ],
    itinerary: [
      { day: 1, title: "Kathmandu Arrival & Briefing", elevation: "1,400 m", walkingHours: "Transfer", description: "Welcome arrival and restricted permit finalization." },
      { day: 2, title: "Travel to Pokhara", elevation: "820 m", walkingHours: "Flight / Drive", description: "Reach lakeside Pokhara overlooking the Annapurna range." },
      { day: 3, title: "Fly to Jomsom & Trek to Kagbeni", elevation: "2,810 m", walkingHours: "3–4 hrs", description: "Early mountain flight between Annapurna and Dhaulagiri; walk up Kali Gandaki riverbed to Kagbeni." },
      { day: 4, title: "Kagbeni to Chele", elevation: "3,050 m", walkingHours: "5–6 hrs", description: "Enter the restricted Upper Mustang gateway past windswept sandbanks and Tangbe village." },
      { day: 5, title: "Chele to Syangboche", elevation: "3,800 m", walkingHours: "6–7 hrs", description: "Cross dramatic canyons and scenic high passes overlooking Nilgiri peaks." },
      { day: 6, title: "Syangboche to Ghami", elevation: "3,520 m", walkingHours: "5–6 hrs", description: "Pass ancient cave shrines and Nepal's longest stone mani prayer wall." },
      { day: 7, title: "Ghami to Tsarang (Charang)", elevation: "3,560 m", walkingHours: "4–5 hrs", description: "Walk across red ochre plateaus to Tsarang's historic fortress and red monastery." },
      { day: 8, title: "Tsarang to Lo Manthang", elevation: "3,840 m", walkingHours: "4 hrs", description: "Cross Lo La pass for your unforgettable first view of the walled capital Lo Manthang." },
      { day: 9, title: "Explore Lo Manthang & Chhoser Sky Caves", elevation: "3,840 m", walkingHours: "4–5 hrs", description: "Guided heritage exploration of ancient monastic murals and multi-story cliff caves." },
      { day: 10, title: "Lo Manthang to Dhakmar via Ghar Gompa", elevation: "3,820 m", walkingHours: "6–7 hrs", description: "Visit 8th-century Lo Gekar monastery nestled beneath crimson sandstone cliffs." },
      { day: 11, title: "Dhakmar to Ghiling", elevation: "3,570 m", walkingHours: "5–6 hrs", description: "Return along high wind-carved ridges overlooking Mustang valley." },
      { day: 12, title: "Ghiling to Chuksang", elevation: "2,980 m", walkingHours: "5–6 hrs", description: "Descend past traditional whitewashed villages and barley fields." },
      { day: 13, title: "Chuksang to Jomsom", elevation: "2,720 m", walkingHours: "5–6 hrs", description: "Exit the restricted zone back to Jomsom for final mountain evening." },
      { day: 14, title: "Fly Jomsom to Pokhara & Onward Connection", elevation: "820 m", walkingHours: "Flight", description: "Morning return flight to Pokhara and onward departure support." },
    ],
  },
];

export function getTrekBySlug(slug: string): TrekPackage | undefined {
  return treks.find((t) => t.slug === slug);
}

export function getTreksByRegion(regionSlug: string): TrekPackage[] {
  return treks.filter((t) => t.regionSlug === regionSlug);
}
