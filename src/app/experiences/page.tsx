import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppBookButton } from "@/components/WhatsAppBookButton";
import { Reveal } from "@/components/Reveal";
import { experiences } from "@/data/experiences";

export const metadata: Metadata = {
  title: "Travel Experiences in Nepal",
  description:
    "Explore Himalayan Trekking, Cultural Tours, Mountain Photography, Village Experiences, Wildlife & Nature, and Adventure Experiences across Nepal.",
};

export default function ExperiencesPage() {
  return (
    <div className="bg-ivory pt-32 pb-24">
      <div className="editorial-container">
        <SectionHeading
          eyebrow="Bespoke Travel Styles"
          title="Experiences Across the Himalayas"
          subtitle="Combine classic trekking routes with heritage valley walks, dawn photography vantage points, rural village hospitality, and serene nature sanctuaries."
        />

        <div className="mt-16 space-y-16">
          {experiences.map((exp, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <Reveal key={exp.id} delayMs={80}>
                <article
                  id={exp.id}
                  className="grid grid-cols-1 items-center gap-8 rounded-sm border border-gold/25 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 shadow-card scroll-mt-28"
                >
                <div
                  className={`lg:col-span-6 ${
                    reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-charcoal">
                    <Image
                      src={exp.image}
                      alt={exp.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 space-y-4 ${
                    reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    {exp.subtitle}
                  </span>
                  <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                    {exp.title}
                  </h2>
                  <p className="text-base leading-relaxed text-charcoal/80">
                    {exp.description}
                  </p>

                  <ul className="space-y-2 pt-2">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-charcoal/80"
                      >
                        <Check className="h-4 w-4 shrink-0 text-forest mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                      Recommended Journeys
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {exp.recommendedTreks.map((t) => (
                        <span
                          key={t}
                          className="rounded-sm bg-ivory px-3 py-1 text-xs font-medium text-forest border border-forest/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4">
                    <WhatsAppBookButton
                      trekTitle={exp.title}
                      label="Inquire via WhatsApp"
                      variant="primary"
                    />
                    <Link href="/contact#inquiry" className="btn-outline-dark">
                      Customize This Trip
                    </Link>
                  </div>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
