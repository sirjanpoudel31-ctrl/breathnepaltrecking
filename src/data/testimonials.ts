export interface TestimonialItem {
  id: string;
  guestName: string;
  country: string;
  trekName: string;
  quote: string;
  isSample: true;
}

/**
 * SAMPLE TESTIMONIALS FOR DEVELOPMENT PREVIEW
 * Replace these sample entries with verified client reviews before going live.
 */
export const sampleTestimonials: TestimonialItem[] = [
  {
    id: "sample-1",
    guestName: "Claire & Henrik M. (Sample Profile)",
    country: "Switzerland",
    trekName: "Mardi Himal Trek",
    quote:
      "Sample review layout: Walking above the clouds at sunrise facing Machhapuchhre felt surreal. Having our Pokhara team adjust the pacing made every mountain morning relaxed and memorable.",
    isSample: true,
  },
  {
    id: "sample-2",
    guestName: "David R. (Sample Profile)",
    country: "United Kingdom",
    trekName: "Everest Base Camp Trek",
    quote:
      "Sample review layout: Clear pre-trip communication on WhatsApp, thoughtful acclimatization stops in Namche and Dingboche, and genuine warmth from our local guide throughout the Khumbu trail.",
    isSample: true,
  },
  {
    id: "sample-3",
    guestName: "Maya & Family (Sample Profile)",
    country: "Australia",
    trekName: "Ghorepani Poon Hill Trek",
    quote:
      "Sample review layout: Our first family trek in Nepal exceeded every expectation—welcoming Gurung villages, rhododendron forests, and the unforgettable golden light across Dhaulagiri.",
    isSample: true,
  },
];
