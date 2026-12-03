import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { DestinationCard } from "@/components/DestinationCard";
import { Reveal } from "@/components/Reveal";
import { destinations } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Nepal Trekking Destinations",
  description:
    "Explore Nepal's premier Himalayan regions: Everest, Annapurna, Langtang, Manaslu, Upper Mustang, and remote Dolpo.",
};

export default function DestinationsPage() {
  return (
    <div className="bg-charcoal text-white pt-32 pb-24">
      <div className="editorial-container">
        <SectionHeading
          eyebrow="Himalayan Geography"
          title="Trekking Regions of Nepal"
          subtitle="From the lakeside gateway of Pokhara to the rain-shadow canyons of Mustang and the turquoise waters of Dolpo, choose the sanctuary that calls to you."
          theme="dark"
        />

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest, idx) => (
            <Reveal key={dest.slug} delayMs={(idx % 3) * 90}>
              <DestinationCard destination={dest} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
