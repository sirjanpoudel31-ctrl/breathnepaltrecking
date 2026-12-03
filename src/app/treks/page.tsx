import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { TreksCatalogClient } from "@/components/TreksCatalogClient";
import { treks } from "@/data/treks";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Trekking Packages in Nepal",
  description:
    "Explore Breath Nepal Trekking's 8 signature Himalayan routes including Everest Base Camp, Annapurna Base Camp, Mardi Himal, Manaslu Circuit, and Upper Mustang.",
};

interface TreksPageProps {
  searchParams: Promise<{
    region?: string;
    duration?: string;
    difficulty?: string;
  }>;
}

export default async function TreksPage({ searchParams }: TreksPageProps) {
  const params = await searchParams;

  return (
    <div className="bg-ivory pt-32 pb-24">
      <div className="editorial-container">
        <SectionHeading
          eyebrow="Himalayan Expeditions"
          title="Trekking Packages in Nepal"
          subtitle="Filter by Himalayan region, duration, or difficulty level. Every route can be customized around your travel dates and comfort preferences."
        />

        <p className="mx-auto mt-5 mb-12 max-w-2xl rounded-sm border border-gold/30 bg-white/90 px-4 py-2.5 text-center text-xs text-charcoal/75">
          {siteConfig.notices.samplePricingDisclaimer}
        </p>

        <TreksCatalogClient
          treks={treks}
          initialRegion={params.region || "all"}
          initialDuration={params.duration || "all"}
          initialDifficulty={params.difficulty || "all"}
        />
      </div>
    </div>
  );
}
