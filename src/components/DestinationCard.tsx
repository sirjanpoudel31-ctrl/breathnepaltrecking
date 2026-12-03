import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import type { Destination } from "@/data/destinations";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-sm bg-charcoal shadow-card">
      <Image
        src={destination.image}
        alt={destination.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/65 to-charcoal/20 transition-opacity duration-500 group-hover:via-charcoal/70" />

      <div className="relative z-10 flex flex-col p-6 sm:p-7 text-white">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          {destination.bestSeason}
        </span>

        <h3 className="mt-2 font-serif text-3xl font-semibold text-white">
          {destination.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-ivory/85">
          {destination.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {destination.popularRoutes.slice(0, 3).map((route) => (
            <span
              key={route}
              className="rounded-sm border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] text-ivory/90 backdrop-blur-sm"
            >
              {route}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <Link
            href={`/destinations/${destination.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light transition-colors hover:text-white"
          >
            Explore Destination
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
