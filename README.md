# Breath Nepal Trekking

Luxury Himalayan trekking & bespoke adventure travel platform for **Breath Nepal Trekking** (Pokhara, Nepal), built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Luxury Editorial Branding**: Deep Forest Green (`#12372A`), Dark Charcoal (`#17211D`), Warm Ivory (`#F7F5EF`), and Muted Gold (`#C6A66B`) with `Cormorant Garamond` serif headings and `Plus Jakarta Sans` body typography.
- **Full-Screen Homepage & Explorer**: High-resolution Himalayan hero, sticky responsive navigation, interactive Region/Duration/Difficulty explorer, featured treks, destinations, company values, travel experiences, and sample testimonials.
- **8 Dedicated Trekking Package Pages (`/treks/[slug]`)**:
  - Everest Base Camp Trek
  - Annapurna Base Camp Trek
  - Annapurna Circuit Trek
  - Mardi Himal Trek
  - Ghorepani Poon Hill Trek
  - Langtang Valley Trek
  - Manaslu Circuit Trek
  - Upper Mustang Trek
- **6 Regional Destination Pages (`/destinations/[slug]`)**: Everest, Annapurna, Langtang, Manaslu, Mustang, and Dolpo.
- **Editorial Photo Gallery (`/gallery`)**: Category filters + keyboard-accessible Lightbox viewer.
- **WhatsApp Integration**: Floating WhatsApp button + contextual `"Book via WhatsApp"` buttons prefilled with the selected trekking package.
- **Validated Inquiry Backend (`POST /api/inquiries`)**: Zod validation, honest submission confirmation (explicitly clarifying inquiry vs. confirmed booking), local server ledger (`data/inquiries.json`), and optional Resend email or Webhook forwarding.
- **SEO & Accessibility**: Page-specific metadata, Open Graph tags, JSON-LD structured data, dynamic `sitemap.xml` and `robots.txt`, custom `404` page, skip link, and reduced-motion support.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure your settings:
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Before Going Live (Owner Checklist)

1. **Contact & WhatsApp Number**: Update `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` and placeholder contact/address/hours in `src/data/siteConfig.ts`.
2. **Inquiry Email Delivery**: Set `RESEND_API_KEY` and `INQUIRY_TO_EMAIL` (or `INQUIRY_WEBHOOK_URL`) in `.env.local` so inquiries forward directly to your company inbox on serverless hosts (e.g., Vercel).
3. **Sample Pricing & Packages**: Review and replace `samplePriceUsd` and itinerary details in `src/data/treks.ts`.
4. **About & Team Details**: Replace editable story notes and team profile placeholders in `src/data/values.ts`.
5. **Testimonials**: Replace sample testimonials in `src/data/testimonials.ts` with verified guest reviews.
6. **Google Maps**: Replace the map placeholder in `src/app/contact/page.tsx` with your verified Google Maps embed iframe.

## Production Build & Deployment

```bash
npm run build
npm run start
```

For deployment on **Vercel**, push this repository to GitHub, import the project in Vercel, and set the environment variables from `.env.example` in the Vercel project settings.
