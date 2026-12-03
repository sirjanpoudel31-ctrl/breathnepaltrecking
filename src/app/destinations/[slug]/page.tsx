import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Check, FileText, Mountain } from "lucide-react";
import { destinations, getDestinationBySlug } from "@/data/destinations";
import { getTreksByRegion } from "@/data/treks";
import { TrekCard } from "@/components/TrekCard";
import { WhatsAppBookButton } from "@/components/WhatsAppBookButton";

interface DestinationDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: DestinationDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return { title: "Destination Not Found" };

  return {
    title: `${dest.name} — Trekking & Expeditions`,
    description: dest.description,
    openGraph: {
      title: `${dest.name} | Breath Nepal Trekking`,
      description: dest.description,
      images: [{ url: dest.image, alt: dest.imageAlt }],
    },
  };
}

export default async function DestinationDetailPage({
  params,
}: DestinationDetailProps) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) notFound();

  const matchingTreks = getTreksByRegion(dest.slug);

  return (
    <div className="bg-ivory">
      {/* Hero */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-charcoal pt-32 pb-16 text-white">
        <Image
          src={dest.image}
          alt={dest.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/30" />

        <div className="editorial-container relative z-10">
          <Link
            href="/destinations"
            className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Destinations
          </Link>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
            {dest.subtitle}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl lg:text-6xl">
            {dest.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/90 sm:text-lg">
            {dest.description}
          </p>
        </div>
      </section>

      {/* Regional Details */}
      <section className="py-16 lg:py-24">
        <div className="editorial-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal">
                Discover {dest.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal/80">
                {dest.overview}
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-charcoal">
                Regional Highlights
              </h3>
              <ul className="mt-4 space-y-3">
                {dest.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-3 rounded-sm border border-gold/25 bg-white p-4 text-sm text-charcoal/85"
                  >
                    <Check className="h-4 w-4 shrink-0 text-forest mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-charcoal">
                Popular Trekking Routes
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {dest.popularRoutes.map((route) => (
                  <span
                    key={route}
                    className="rounded-sm border border-forest/25 bg-white px-4 py-2 text-sm font-medium text-forest"
                  >
                    {route}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-sm border border-gold/30 bg-white p-7 shadow-card space-y-6">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 shrink-0 text-gold-dark mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                    Best Trekking Season
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-charcoal">
                    {dest.bestSeason}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mountain className="h-5 w-5 shrink-0 text-gold-dark mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                    Typical Elevation Range
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-charcoal">
                    {dest.elevationRange}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 shrink-0 text-gold-dark mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                    Permit Information
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal/75">
                    {dest.permitNote}
                  </p>
                </div>
              </div>

              <div className="border-t border-charcoal/10 pt-5 space-y-3">
                <WhatsAppBookButton
                  trekTitle={`${dest.name} Trek`}
                  label={`Plan ${dest.name} via WhatsApp`}
                  variant="primary"
                  className="w-full"
                />
                <Link href="/contact#inquiry" className="btn-outline-dark w-full">
                  Request Custom {dest.name} Itinerary
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Matching Packages */}
      <section className="border-t border-gold/25 bg-ivory-warm py-16 lg:py-24">
        <div className="editorial-container">
          <h2 className="font-serif text-3xl font-semibold text-charcoal">
            Curated Packages in {dest.name}
          </h2>

          {matchingTreks.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {matchingTreks.map((trek) => (
                <TrekCard key={trek.slug} trek={trek} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-sm border border-gold/30 bg-white p-8 sm:p-10">
              <h3 className="font-serif text-2xl font-semibold text-charcoal">
                Custom Expedition Planning for {dest.name}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/75">
                Because Dolpo journeys require bespoke permit scheduling, domestic western-Nepal flight connections, and seasonal camping or homestay logistics, our Pokhara expedition planners tailor each {dest.name} itinerary individually.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <WhatsAppBookButton
                  trekTitle={`${dest.name} Expedition`}
                  variant="primary"
                />
                <Link href="/contact#inquiry" className="btn-outline-dark">
                  Submit Dolpo Inquiry
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
