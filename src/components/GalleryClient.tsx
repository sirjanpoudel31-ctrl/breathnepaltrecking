"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import type { GalleryCategory, GalleryPhoto } from "@/data/gallery";
import { Reveal } from "@/components/Reveal";

interface GalleryClientProps {
  photos: GalleryPhoto[];
}

const categories: GalleryCategory[] = [
  "All",
  "Mountains",
  "Trails",
  "Villages & Culture",
  "Sunrise & Lakes",
];

export function GalleryClient({ photos }: GalleryClientProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePhotos =
    activeCategory === "All"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, visiblePhotos.length]);

  const currentPhoto =
    selectedIndex !== null ? visiblePhotos[selectedIndex] : null;

  return (
    <div>
      {/* Category Pills */}
      <div
        role="tablist"
        aria-label="Filter gallery photographs by theme"
        className="flex flex-wrap items-center justify-center gap-2.5"
      >
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedIndex(null);
              }}
              className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                active
                  ? "bg-forest text-white shadow-sm"
                  : "border border-charcoal/15 bg-white text-charcoal/80 hover:border-forest hover:text-forest"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Editorial Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePhotos.map((photo, idx) => (
          <Reveal key={photo.id} delayMs={(idx % 3) * 80}>
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative flex w-full flex-col overflow-hidden rounded-sm border border-charcoal/10 bg-white text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <span className="absolute left-3 top-3 rounded-sm bg-charcoal/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold-light backdrop-blur-sm">
                  {photo.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-xl font-semibold text-charcoal group-hover:text-forest transition-colors">
                  {photo.title}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-charcoal/65">
                  <MapPin className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                  {photo.location}
                </p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox Modal */}
      {currentPhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 sm:p-8 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-sm border border-gold/30 bg-charcoal shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/80 text-white hover:bg-gold hover:text-charcoal transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-black">
              <Image
                src={currentPhoto.image}
                alt={currentPhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visiblePhotos.length) %
                          visiblePhotos.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-charcoal/75 text-white hover:bg-gold hover:text-charcoal transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % visiblePhotos.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-charcoal/75 text-white hover:bg-gold hover:text-charcoal transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-white/10 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  {currentPhoto.location}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                  {currentPhoto.title}
                </h3>
                <p className="mt-1 text-sm text-ivory/75">{currentPhoto.caption}</p>
              </div>
              <span className="shrink-0 text-xs text-ivory/60">
                {selectedIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
