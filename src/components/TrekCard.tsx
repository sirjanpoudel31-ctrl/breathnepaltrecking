import Image from "next/image";
import Link from "next/link";
import { Clock, Mountain, ArrowRight, Compass } from "lucide-react";
import type { TrekPackage } from "@/data/treks";

interface TrekCardProps {
  trek: TrekPackage;
}

export function TrekCard({ trek }: TrekCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-charcoal/10 bg-white shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-editorial">
      <Link
        href={`/treks/${trek.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-charcoal"
      >
        <Image
          src={trek.image}
          alt={trek.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/15 to-transparent" />
        <div className="absolute left-4 top-4">
          <span className="inline-block rounded-sm bg-charcoal/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm">
            {trek.region}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ivory/95">
            <Clock className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
            {trek.durationLabel}
          </span>
          <span className="rounded-sm bg-forest/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm border border-gold/40">
            Sample from ${trek.samplePriceUsd.toLocaleString()}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-charcoal/65">
          <span className="inline-flex items-center gap-1">
            <Mountain className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            Max {trek.maxAltitude.split("(")[0].trim()}
          </span>
          <span className="inline-flex items-center gap-1">
            <Compass className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
            {trek.difficulty}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-2xl font-semibold text-charcoal transition-colors group-hover:text-forest">
          <Link href={`/treks/${trek.slug}`}>{trek.title}</Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal/75">
          {trek.shortDescription}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-charcoal/10 pt-4">
          <Link
            href={`/treks/${trek.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:text-gold-dark"
          >
            Book This Trek
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <span className="text-[11px] text-charcoal/55">{trek.bestSeason.split("&")[0].trim()}</span>
        </div>
      </div>
    </article>
  );
}
