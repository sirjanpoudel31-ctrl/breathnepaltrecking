import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Compass,
  HeartHandshake,
  Leaf,
  Map,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppBookButton } from "@/components/WhatsAppBookButton";
import { aboutContent, companyValues } from "@/data/values";

export const metadata: Metadata = {
  title: "About Us — Pokhara Trekking Agency",
  description:
    "Learn about Breath Nepal Trekking in Pokhara, Nepal—our story, mission, vision, values, team placeholders, and commitment to sustainable Himalayan tourism.",
};

const iconMap = {
  Compass,
  Sparkles,
  HeartHandshake,
  Map,
  Leaf,
  Users,
  ShieldCheck,
};

export default function AboutPage() {
  return (
    <div className="bg-ivory">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-charcoal pt-36 pb-20 text-white">
        <Image
          src="/images/about-pokhara.jpg"
          alt="Pokhara Phewa Lake reflecting snow-covered Annapurna peaks at sunrise"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/65 to-charcoal" />
        <div className="editorial-container relative z-10 max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
            About Breath Nepal Trekking
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Rooted in Pokhara.
            <span className="block italic font-normal text-gold-light mt-1">
              Devoted to the Himalayas.
            </span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ivory/85 sm:text-lg">
            Authentic Nepalese hospitality, thoughtful mountain pacing, and
            personalized care for travellers from around the world.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-24">
        <div className="editorial-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-sm border border-gold/30 shadow-editorial">
              <Image
                src="/images/exp-cultural.jpg"
                alt="Traditional stone Gurung mountain village beneath Annapurna peaks in Nepal"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
              {aboutContent.story.eyebrow}
            </span>
            <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              {aboutContent.story.title}
            </h2>
            {aboutContent.story.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-charcoal/80">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-gold/25 bg-white py-16 lg:py-20">
        <div className="editorial-container grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-sm border border-gold/30 bg-ivory p-8 sm:p-10">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Our Mission
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal">
              Craft Every Trail With Care
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/80">
              {aboutContent.mission}
            </p>
          </div>
          <div className="rounded-sm bg-forest p-8 sm:p-10 text-white">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              Our Vision
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold">
              Hospitality Without Compromise
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ivory/85">
              {aboutContent.vision}
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-24 bg-ivory-warm">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="Our Values"
            title="Guiding Principles on Every Expedition"
            subtitle="We focus on honest preparation, safety awareness, and respectful mountain stewardship rather than inflated claims."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {companyValues.map((val) => {
              const Icon = iconMap[val.iconName];
              return (
                <div
                  key={val.title}
                  className="rounded-sm border border-gold/25 bg-white p-7 shadow-card"
                >
                  <Icon className="h-6 w-6 text-forest" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Team (Editable) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="Our Team"
            title="Meet the People Behind Your Journey"
            subtitle="Editable team profile cards—ready for the company owner to populate with verified names, portraits, and guide credentials."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {aboutContent.team.map((member) => (
              <div
                key={member.name}
                className="flex flex-col justify-between rounded-sm border border-charcoal/15 bg-ivory p-7"
              >
                <div>
                  <span className="inline-block rounded-sm bg-gold/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                    Editable Profile
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-forest">
                    {member.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/75">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainable Tourism */}
      <section className="py-16 lg:py-24 bg-charcoal text-white">
        <div className="editorial-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light">
              Responsible Travel
            </span>
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
              Our Commitment to Sustainable Tourism
            </h2>
            <p className="text-base leading-relaxed text-ivory/80">
              The Himalayas sustain communities, glaciers, and cultures that
              deserve lasting care. Every Breath Nepal Trekking itinerary aims
              to leave a positive local footprint.
            </p>
            <ul className="space-y-3 pt-2">
              {aboutContent.sustainability.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-ivory/90">
                  <Check className="h-4 w-4 shrink-0 text-gold mt-1" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/treks" className="btn-gold">
                Explore Our Treks
              </Link>
              <WhatsAppBookButton variant="outline-light" />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-gold/30">
              <Image
                src="/images/exp-wildlife.jpg"
                alt="Blooming rhododendrons in protected Himalayan forest of Nepal"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
