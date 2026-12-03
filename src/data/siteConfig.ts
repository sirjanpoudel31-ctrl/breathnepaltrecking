export const siteConfig = {
  name: "Breath Nepal Trekking",
  tagline: "Breathe the Himalayas. Experience Nepal.",
  alternativeHeadline: "Beyond the Mountains. Beyond Expectations.",
  description:
    "Luxury & bespoke Himalayan trekking, cultural journeys, and mountain adventures curated from Pokhara, Nepal.",
  location: "Pokhara, Nepal",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  /**
   * Editable Contact Details
   * Replace these placeholder values with verified company details before launch.
   */
  contact: {
    whatsappNumber:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "9779800000000",
    whatsappDisplay: "+977 980-000-0000 (Configurable Placeholder)",
    phoneDisplay: "+977 61-000000 (Placeholder — Update Before Launch)",
    email: "inquiries@breathnepaltrekking.example",
    officeAddress:
      "Lakeside Road, Ward 6, Pokhara 33700, Gandaki Province, Nepal (Editable Office Address)",
    businessHours: [
      { days: "Sunday – Friday", hours: "07:00 AM – 07:00 PM NPT (Placeholder)" },
      { days: "Saturday", hours: "08:00 AM – 04:00 PM NPT (Placeholder)" },
    ],
    mapEmbedNote:
      "Lakeside, Pokhara, Nepal — Replace this interactive map frame with your verified Google Maps Embed URL.",
  },

  social: {
    instagram: "https://instagram.com/breathnepaltrekking",
    facebook: "https://facebook.com/breathnepaltrekking",
    youtube: "https://youtube.com/@breathnepaltrekking",
  },

  notices: {
    samplePricingDisclaimer:
      "All displayed rates are illustrative sample estimates for planning purposes. Final trip pricing is personalized based on group size, travel season, lodge tier, and domestic flight availability.",
    editableDetailsNote:
      "Company profile details, team bios, and contact placeholders are structured in src/data/siteConfig.ts for quick owner updates.",
  },
} as const;
