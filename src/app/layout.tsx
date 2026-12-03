import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CookieNotice } from "@/components/CookieNotice";
import { PageTransition } from "@/components/PageTransition";
import { siteConfig } from "@/data/siteConfig";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} | Luxury Nepal Trekking Company & Pokhara Agency`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Breath Nepal Trekking in Pokhara, Nepal crafts personalized Everest Base Camp, Annapurna Base Camp, Mardi Himal, Manaslu & Upper Mustang trekking journeys.",
  keywords: [
    "Nepal Trekking Company",
    "Trekking in Nepal",
    "Pokhara Trekking Agency",
    "Everest Base Camp Trek",
    "Annapurna Base Camp Trek",
    "Mardi Himal Trek",
    "Nepal Adventure Tours",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description:
      "Discover extraordinary journeys through Nepal's breathtaking mountains, ancient cultures and unforgettable landscapes.",
    images: [
      {
        url: "/images/hero-himalayas.jpg",
        width: 1408,
        height: 768,
        alt: "Golden dawn over Himalayan peaks in Nepal — Breath Nepal Trekking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/images/hero-himalayas.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pokhara",
      addressRegion: "Gandaki Province",
      addressCountry: "NP",
    },
    areaServed: "Nepal",
  };

  return (
    <html lang="en">
      <body className="font-sans bg-ivory text-charcoal antialiased flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <JsonLd data={organizationJsonLd} />
        <Navbar />
        <main id="main-content" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <FloatingWhatsApp />
        <CookieNotice />
      </body>
    </html>
  );
}
