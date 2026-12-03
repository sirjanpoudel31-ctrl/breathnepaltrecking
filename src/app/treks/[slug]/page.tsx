import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Compass,
  Home,
  MapPin,
  Mountain,
  Utensils,
  X,
} from "lucide-react";
import { getTrekBySlug, treks } from "@/data/treks";
import { siteConfig } from "@/data/siteConfig";
import { WhatsAppBookButton } from "@/components/WhatsAppBookButton";
import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";

interface TrekDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return treks.map((trek) => ({ slug: trek.slug }));
}

export async function generateMetadata({
  params,
}: TrekDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const trek = getTrekBySlug(slug);
  if (!trek) return { title: "Trek Not Found" };

  return {
    title: `${trek.title} (${trek.durationLabel})`,
    description: trek.shortDescription,
    openGraph: {
      title: `${trek.title} | ${siteConfig.name}`,
      description: trek.shortDescription,
      images: [{ url: trek.image, alt: trek.imageAlt }],
    },
  };
}

export default async function TrekDetailPage({ params }: TrekDetailPageProps) {
  const { slug } = await params;
  const trek = getTrekBySlug(slug);
  if (!trek) notFound();

  const tripJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: trek.title,
    description: trek.shortDescription,
    touristType: ["Adventure travellers", "International tourists"],
    itinerary: {
      "@type": "ItemList",
      numberOfItems: trek.itinerary.length,
      itemListElement: trek.itinerary.map((d) => ({
        "@type": "ListItem",
        position: d.day,
        name: `Day ${d.day}: ${d.title}`,
      })),
    },
  };

  return (
    <div className="bg-ivory">
      <JsonLd data={tripJsonLd} />

      {/* Hero Banner */}
      <section className="relative flex min-h-[65vh] items-end overflow-hidden bg-charcoal pt-32 pb-14 text-white">
        <Image
          src={trek.image}
          alt={trek.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/30" />

        <div className="editorial-container relative z-10">
          <Link
            href="/treks"
            className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Trekking Packages
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/destinations/${trek.regionSlug}`}
              className="rounded-sm bg-gold px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal hover:bg-gold-light transition-colors"
            >
              {trek.region}
            </Link>
            <span className="rounded-sm border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-medium text-ivory backdrop-blur-sm">
              Sample Price Estimate: ${trek.samplePriceUsd.toLocaleString()} USD
            </span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            {trek.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/90 sm:text-lg">
            {trek.shortDescription}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a href="#book-inquiry" className="btn-gold">
              Book This Trek
            </a>
            <WhatsAppBookButton
              trekTitle={trek.title}
              variant="outline-light"
            />
          </div>
        </div>
      </section>

      {/* Quick Fact Strip */}
      <section className="border-b border-gold/25 bg-white">
        <div className="editorial-container grid grid-cols-2 gap-6 py-7 md:grid-cols-5">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">
              <Clock className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              Duration
            </p>
            <p className="mt-1 font-serif text-xl font-semibold text-charcoal">
              {trek.durationLabel}
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">
              <Compass className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              Difficulty
            </p>
            <p className="mt-1 font-serif text-xl font-semibold text-charcoal">
              {trek.difficulty}
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">
              <Mountain className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              Max Altitude
            </p>
            <p className="mt-1 font-serif text-xl font-semibold text-charcoal">
              {trek.maxAltitude}
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">
              <Calendar className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              Best Season
            </p>
            <p className="mt-1 font-serif text-lg font-semibold text-charcoal">
              {trek.bestSeason}
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">
              <MapPin className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              Sample Starting Rate
            </p>
            <p className="mt-1 font-serif text-xl font-semibold text-forest">
              ${trek.samplePriceUsd.toLocaleString()} USD*
            </p>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <section className="py-16 lg:py-24">
        <div className="editorial-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-14">
            {/* Overview & Highlights */}
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal">
                Journey Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal/80">
                {trek.overview}
              </p>

              <h3 className="mt-8 font-serif text-2xl font-semibold text-charcoal">
                Signature Highlights
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {trek.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-sm border border-gold/25 bg-white p-4 text-sm text-charcoal/85"
                  >
                    <Check className="h-4 w-4 shrink-0 text-forest mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Day-by-Day Itinerary */}
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal">
                Day-by-Day Itinerary
              </h2>
              <p className="mt-2 text-sm text-charcoal/65">
                Flexible pacing—every itinerary below can be customized around your arrival dates and acclimatization comfort.
              </p>

              <div className="mt-6 space-y-4">
                {trek.itinerary.map((day) => (
                  <div
                    key={day.day}
                    className="rounded-sm border border-charcoal/10 bg-white p-5 sm:p-6 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-block rounded-sm bg-forest/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
                        Day {day.day}
                      </span>
                      <div className="flex items-center gap-4 text-xs text-charcoal/65">
                        <span>Elevation: {day.elevation}</span>
                        <span>Duration: {day.walkingHours}</span>
                      </div>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-charcoal">
                      {day.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                      {day.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Accommodation & Meals */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-sm border border-gold/25 bg-white p-6">
                <div className="flex items-center gap-2 text-forest">
                  <Home className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-semibold text-charcoal">
                    Accommodation
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                  {trek.accommodation}
                </p>
              </div>
              <div className="rounded-sm border border-gold/25 bg-white p-6">
                <div className="flex items-center gap-2 text-forest">
                  <Utensils className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-semibold text-charcoal">
                    Meals &amp; Dining
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                  {trek.mealsInfo}
                </p>
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-sm border border-forest/20 bg-white p-6">
                <h3 className="font-serif text-2xl font-semibold text-forest">
                  What&apos;s Included
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
                  {trek.included.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-forest mt-1" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-sm border border-charcoal/15 bg-white p-6">
                <h3 className="font-serif text-2xl font-semibold text-charcoal">
                  What&apos;s Excluded
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
                  {trek.excluded.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <X className="h-4 w-4 shrink-0 text-charcoal/50 mt-1" aria-hidden="true" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Sticky Summary Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-sm border border-gold/40 bg-forest p-7 text-white shadow-editorial">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Sample Estimate (Editable)
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-serif text-4xl font-semibold">
                    ${trek.samplePriceUsd.toLocaleString()}
                  </span>
                  <span className="text-xs text-ivory/80">USD / person (sample)</span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ivory/80">
                  *Illustrative starting estimate. Final pricing varies with group size, season, flight options, and lodge tier.
                </p>

                <div className="mt-6 space-y-3">
                  <WhatsAppBookButton
                    trekTitle={trek.title}
                    variant="gold"
                    className="w-full"
                  />
                  <a href="#book-inquiry" className="btn-outline-light w-full">
                    Send Custom Inquiry
                  </a>
                </div>
              </div>

              <div className="rounded-sm border border-charcoal/15 bg-white p-6 text-xs leading-relaxed text-charcoal/75">
                <p className="font-semibold uppercase tracking-wider text-charcoal">
                  Need Private Dates?
                </p>
                <p className="mt-2">
                  Our Pokhara team arranges private departures for solo travellers, couples, and families throughout the trekking seasons.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Embedded Package Inquiry Form */}
      <section id="book-inquiry" className="border-t border-gold/25 bg-ivory-warm py-16 lg:py-24">
        <div className="editorial-container max-w-4xl">
          <InquiryForm defaultPackage={trek.title} />
        </div>
      </section>
    </div>
  );
}
