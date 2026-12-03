"use client";

import { useMemo, useState } from "react";
import { Search, RotateCcw } from "lucide-react";
import type { TrekPackage } from "@/data/treks";
import { TrekCard } from "@/components/TrekCard";
import { Reveal } from "@/components/Reveal";

interface TreksCatalogClientProps {
  treks: TrekPackage[];
  initialRegion?: string;
  initialDuration?: string;
  initialDifficulty?: string;
}

export function TreksCatalogClient({
  treks,
  initialRegion = "all",
  initialDuration = "all",
  initialDifficulty = "all",
}: TreksCatalogClientProps) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState(initialRegion);
  const [duration, setDuration] = useState(initialDuration);
  const [difficulty, setDifficulty] = useState(initialDifficulty);

  const filtered = useMemo(() => {
    return treks.filter((trek) => {
      if (region !== "all" && trek.regionSlug !== region) return false;
      if (duration !== "all" && trek.durationCategory !== duration) return false;
      if (difficulty !== "all" && trek.difficulty !== difficulty) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const matches =
          trek.title.toLowerCase().includes(q) ||
          trek.region.toLowerCase().includes(q) ||
          trek.shortDescription.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [treks, region, duration, difficulty, query]);

  const resetFilters = () => {
    setQuery("");
    setRegion("all");
    setDuration("all");
    setDifficulty("all");
  };

  return (
    <div>
      {/* Filter Bar */}
      <div className="rounded-sm border border-gold/25 bg-white p-5 sm:p-6 shadow-card">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <label htmlFor="trek-search" className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal/70">
              Search Treks
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/45" aria-hidden="true" />
              <input
                id="trek-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Everest, Mardi, Mustang..."
                className="w-full rounded-sm border border-charcoal/20 bg-ivory/50 py-2.5 pl-9 pr-3 text-sm text-charcoal focus:border-forest focus:outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-region" className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal/70">
              Region
            </label>
            <select
              id="filter-region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-charcoal/20 bg-ivory/50 px-3 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
            >
              <option value="all">All Regions</option>
              <option value="everest-region">Everest Region</option>
              <option value="annapurna-region">Annapurna Region</option>
              <option value="langtang-region">Langtang Region</option>
              <option value="manaslu-region">Manaslu Region</option>
              <option value="mustang-region">Mustang Region</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-duration" className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal/70">
              Duration
            </label>
            <select
              id="filter-duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-charcoal/20 bg-ivory/50 px-3 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
            >
              <option value="all">Any Duration</option>
              <option value="Short (4–7 Days)">Short (4–7 Days)</option>
              <option value="Classic (8–12 Days)">Classic (8–12 Days)</option>
              <option value="Expedition (13+ Days)">Expedition (13+ Days)</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-difficulty" className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal/70">
              Difficulty
            </label>
            <select
              id="filter-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-charcoal/20 bg-ivory/50 px-3 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
            >
              <option value="all">All Levels</option>
              <option value="Easy to Moderate">Easy to Moderate</option>
              <option value="Moderate">Moderate</option>
              <option value="Challenging">Challenging</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/10 pt-3 text-xs text-charcoal/65">
          <span>
            Showing <strong>{filtered.length}</strong> of <strong>{treks.length}</strong> curated packages
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 font-semibold text-forest hover:text-gold-dark transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Filters
          </button>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-sm border border-gold/25 bg-white p-12 text-center">
          <h3 className="font-serif text-2xl font-semibold text-charcoal">
            No matching packages found
          </h3>
          <p className="mt-2 text-sm text-charcoal/70">
            Adjust your filters or ask our Pokhara specialists to tailor a bespoke itinerary for your dates.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-outline-dark mt-6"
          >
            Show All Packages
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((trek, idx) => (
            <Reveal key={trek.slug} delayMs={(idx % 3) * 90}>
              <TrekCard trek={trek} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
