import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Sparkles,
  HeartHandshake,
  Map,
  Leaf,
  Users,
  ShieldCheck,
  Quote,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { HeroSearchBar } from "@/components/HeroSearchBar";
import { SectionHeading } from "@/components/SectionHeading";
import { TrekCard } from "@/components/TrekCard";
import { DestinationCard } from "@/components/DestinationCard";
import { WhatsAppBookButton } from "@/components/WhatsAppBookButton";
import { Reveal } from "@/components/Reveal";
import { treks } from "@/data/treks";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { companyValues } from "@/data/values";
import { sampleTestimonials } from "@/data/testimonials";
import { siteConfig } from "@/data/siteConfig";

const iconMap = {
  Compass,
  Sparkles,
  HeartHandshake,
  Map,
  Leaf,
  Users,
  ShieldCheck,
};

export default function HomePage() {
  const featuredTreks = treks.filter((t) => t.featured);
  const additionalTreks = treks.filter((t) => !t.featured).slice(0, 2);
  const showcasedTreks = [...featuredTreks, ...additionalTreks];

  return (
    <>
      {/* 1. FULL-SCREEN HERO SECTION */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-charcoal pt-24 pb-32 sm:pb-36">
        <Image
          src="/images/hero-himalayas.jpg"
          alt="Golden-hour sunrise illuminating Himalayan mountain peaks above emerald pine forests in Nepal"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/85" />

        <div className="editorial-container relative z-10 flex flex-col items-center text-center text-white">
          <div className="mb-8 opacity-0 animate-fade-up">
            <BrandLogo variant="light" size="lg" asLink={false} />
          </div>

          <p
            style={{ animationDelay: "120ms" }}
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold-light opacity-0 animate-fade-up"
          >
            <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
            Pokhara, Nepal &bull; Bespoke Himalayan Journeys
            <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
          </p>

          <h1
            style={{ animationDelay: "220ms" }}
            className="max-w-4xl font-serif text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl opacity-0 animate-fade-up"
          >
            Breathe the Himalayas.
            <span className="block italic font-normal text-gold-light mt-1">
              Experience Nepal.
            </span>
          </h1>

          <p
            style={{ animationDelay: "340ms" }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/90 sm:text-lg opacity-0 animate-fade-up"
          >
            Discover extraordinary journeys through Nepal&apos;s breathtaking
            mountains, ancient cultures and unforgettable landscapes.
          </p>

          <div
            style={{ animationDelay: "460ms" }}
            className="mt-9 flex flex-col sm:flex-row items-center gap-4 opacity-0 animate-fade-up"
          >
            <Link href="/treks" className="btn-gold min-w-[210px]">
              Explore Our Treks
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact#inquiry" className="btn-outline-light min-w-[210px]">
              Plan Your Journey
            </Link>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        >
          <span className="text-[10px] uppercase tracking-[0.28em] text-ivory/65">
            Scroll
          </span>
          <span className="relative h-8 w-[1px] overflow-hidden bg-white/20">
            <span className="absolute inset-x-0 top-0 h-full bg-gold animate-scroll-line" />
          </span>
        </div>
      </section>

      {/* 2. PREMIUM SEARCH & EXPLORATION BAR */}
      <section className="relative z-20 -mt-20 px-4 sm:px-8">
        <HeroSearchBar />
      </section>

      {/* 3. SIGNATURE TREKKING PACKAGES */}
      <section className="py-20 lg:py-28 bg-ivory">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="Curated Expeditions"
            title="Signature Himalayan Trekking Packages"
            subtitle="Thoughtfully paced itineraries from gentle rhododendron ridges above Pokhara to high-altitude passes across Everest, Annapurna, Manaslu, and Mustang."
          />

          <p className="mx-auto mt-5 max-w-2xl rounded-sm border border-gold/30 bg-white/80 px-4 py-2.5 text-center text-xs text-charcoal/75">
            {siteConfig.notices.samplePricingDisclaimer}
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {showcasedTreks.map((trek, idx) => (
              <Reveal key={trek.slug} delayMs={(idx % 3) * 90}>
                <TrekCard trek={trek} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/treks" className="btn-primary">
              View All 8 Trekking Packages
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. DESTINATIONS EXPLORATION */}
      <section className="py-20 lg:py-28 bg-charcoal text-white">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="Iconic Regions"
            title="Explore Nepal's Great Mountain Sanctuaries"
            subtitle="Six distinct Himalayan landscapes—each with its own living culture, seasonal rhythm, and unforgettable horizons."
            theme="dark"
          />

          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((dest, idx) => (
              <Reveal key={dest.slug} delayMs={(idx % 3) * 90}>
                <DestinationCard destination={dest} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE BREATH NEPAL TREKKING */}
      <section className="py-20 lg:py-28 bg-ivory-warm">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Why Choose Breath Nepal Trekking?"
            subtitle="From our lakeside headquarters in Pokhara, we unite attentive personal care, local trail wisdom, and deep respect for Himalayan communities."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyValues.map((value) => {
              const Icon = iconMap[value.iconName];
              return (
                <div
                  key={value.title}
                  className="flex flex-col rounded-sm border border-gold/25 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-forest/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-forest/10 text-forest">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-charcoal">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                    {value.description}
                  </p>
                </div>
              );
            })}

            {/* Editorial Pokhara Anchor Card */}
            <div className="flex flex-col justify-between rounded-sm bg-forest p-7 text-white shadow-editorial">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Pokhara Hospitality
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug">
                  Beyond the Mountains. Beyond Expectations.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                  Speak directly with our Pokhara trip planners to shape dates,
                  lodge comfort, and private pacing around your wishes.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light hover:text-white transition-colors"
                >
                  Read Our Story
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRAVEL EXPERIENCES */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="editorial-container">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Ways to Travel"
              title="Curated Himalayan Experiences"
              subtitle="Every traveller connects with Nepal differently—choose alpine summits, quiet monastery courtyards, golden-hour photography, or rural village life."
              align="left"
            />
            <Link href="/experiences" className="btn-outline-dark shrink-0">
              All Experiences
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((exp) => (
              <Link
                key={exp.id}
                href={`/experiences#${exp.id}`}
                className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-sm bg-charcoal p-6 text-white shadow-card"
              >
                <Image
                  src={exp.image}
                  alt={exp.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    {exp.subtitle}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold">
                    {exp.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ivory/85">
                    {exp.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SAMPLE TESTIMONIALS */}
      <section className="py-20 lg:py-28 bg-ivory">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="Traveller Stories"
            title="Guest Perspectives & Sample Layouts"
            subtitle="Clearly marked sample testimonials shown during development—ready to be replaced with verified guest feedback."
          />

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {sampleTestimonials.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-sm border border-gold/30 bg-white p-7 shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Quote className="h-6 w-6 text-gold" aria-hidden="true" />
                    <span className="rounded-sm bg-gold/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                      Sample Testimonial
                    </span>
                  </div>
                  <p className="mt-5 font-serif text-xl italic leading-relaxed text-charcoal/90">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 border-t border-charcoal/10 pt-4">
                  <p className="text-sm font-semibold text-charcoal">
                    {item.guestName}
                  </p>
                  <p className="mt-0.5 text-xs text-charcoal/60">
                    {item.country} &bull; {item.trekName}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BESPOKE INQUIRY & WHATSAPP CONCIERGE BANNER */}
      <section className="relative overflow-hidden bg-forest py-20 lg:py-24 text-white">
        <div className="editorial-container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
              <span className="h-[1px] w-6 bg-gold" aria-hidden="true" />
              Start Planning From Pokhara
            </span>
            <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-5xl">
              Beyond the Mountains.
              <span className="block text-gold-light italic font-normal mt-1">
                Beyond Expectations.
              </span>
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-ivory/85">
              Whether you envision a private sunrise trek on Mardi Himal or a
              classic 14-day Everest Base Camp expedition, our Pokhara planners
              respond promptly via WhatsApp or detailed inquiry form.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <WhatsAppBookButton variant="gold" />
              <Link href="/contact#inquiry" className="btn-outline-light">
                Open Inquiry Form
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-gold/40 shadow-2xl">
              <Image
                src="/images/about-pokhara.jpg"
                alt="Phewa Lake in Pokhara reflecting the Annapurna Himalayan range at dawn"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
