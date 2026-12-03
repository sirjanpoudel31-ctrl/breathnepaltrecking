"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Clock, Mountain } from "lucide-react";

export function HeroSearchBar() {
  const router = useRouter();
  const [region, setRegion] = useState("all");
  const [duration, setDuration] = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (region !== "all") params.set("region", region);
    if (duration !== "all") params.set("duration", duration);
    if (difficulty !== "all") params.set("difficulty", difficulty);
    const qs = params.toString();
    router.push(qs ? `/treks?${qs}` : "/treks");
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Explore trekking packages by region, duration, and difficulty"
      className="mx-auto max-w-5xl rounded-sm border border-gold/30 bg-white/95 p-5 sm:p-7 shadow-editorial backdrop-blur-md"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
        <div className="md:col-span-3">
          <label
            htmlFor="hero-region"
            className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest"
          >
            <MapPin className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            Region
          </label>
          <select
            id="hero-region"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-charcoal/15 bg-ivory/70 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
          >
            <option value="all">All Himalayan Regions</option>
            <option value="everest-region">Everest Region</option>
            <option value="annapurna-region">Annapurna Region</option>
            <option value="langtang-region">Langtang Region</option>
            <option value="manaslu-region">Manaslu Region</option>
            <option value="mustang-region">Mustang Region</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="hero-duration"
            className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest"
          >
            <Clock className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            Duration
          </label>
          <select
            id="hero-duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-charcoal/15 bg-ivory/70 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
          >
            <option value="all">Any Duration</option>
            <option value="Short (4–7 Days)">Short (4–7 Days)</option>
            <option value="Classic (8–12 Days)">Classic (8–12 Days)</option>
            <option value="Expedition (13+ Days)">Expedition (13+ Days)</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="hero-difficulty"
            className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest"
          >
            <Mountain className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            Difficulty
          </label>
          <select
            id="hero-difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-charcoal/15 bg-ivory/70 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
          >
            <option value="all">All Levels</option>
            <option value="Easy to Moderate">Easy to Moderate</option>
            <option value="Moderate">Moderate</option>
            <option value="Challenging">Challenging</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <button type="submit" className="btn-primary w-full py-3">
            <Search className="h-4 w-4" aria-hidden="true" />
            Explore Treks
          </button>
        </div>
      </div>
    </form>
  );
}
