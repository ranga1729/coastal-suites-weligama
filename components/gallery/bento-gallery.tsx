"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { GalleryCategories, GalleryPhotos } from "@/data/data";
import { GalleryCategory, GalleryPhoto } from "@/types/types";

function getBentoSpanClass(index: number): string {
  // Repeating 8-tile balanced Bento cadence (two mirrored 12x2 blocks)
  const slot = index % 8;

  switch (slot) {
    case 0:
      // Block A: Large Left Hero Tile (6 cols x 2 rows)
      return "sm:col-span-2 lg:col-span-6 lg:row-span-2";
    case 1:
      // Block A: Top-Right Wide Tile (6 cols x 1 row)
      return "sm:col-span-2 lg:col-span-6 lg:row-span-1";
    case 2:
    case 3:
      // Block A: Two Bottom-Right Detail Tiles (3 cols x 1 row each)
      return "sm:col-span-1 lg:col-span-3 lg:row-span-1";
    case 4:
      // Block B: Top-Left Wide Tile (6 cols x 1 row)
      return "sm:col-span-2 lg:col-span-6 lg:row-span-1";
    case 5:
      // Block B: Large Right Hero Tile (6 cols x 2 rows)
      return "sm:col-span-2 lg:col-span-6 lg:row-span-2";
    case 6:
    case 7:
      // Block B: Two Bottom-Left Detail Tiles (3 cols x 1 row each)
      return "sm:col-span-1 lg:col-span-3 lg:row-span-1";
    default:
      return "sm:col-span-1 lg:col-span-4 lg:row-span-1";
  }
}

export default function BentoGallery() {
  const [activeCategory, setActiveCategory] = useState<"all" | GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "all") return GalleryPhotos;
    return GalleryPhotos.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    return {
      all: GalleryPhotos.length,
      bedroom: GalleryPhotos.filter((p) => p.category === "bedroom").length,
      bathroom: GalleryPhotos.filter((p) => p.category === "bathroom").length,
      exterior: GalleryPhotos.filter((p) => p.category === "exterior").length,
      other: GalleryPhotos.filter((p) => p.category == "other").length
    };
  }, []);

  // Keyboard navigation when lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto: GalleryPhoto | null =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  return (
    <>
      {/* Sticky Filter Bar */}
      <div className="sticky top-(--header-h) z-30 border-y border-[#E6DFD1] bg-[#FCFBF7]/90 backdrop-blur-md">
        <div className="max-w-360 mx-auto px-4 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter property gallery by space"
            className="flex flex-wrap items-center gap-2"
          >
            {GalleryCategories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat.key);
                    setLightboxIndex(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#F2B84B] text-[#181715]"
                      : "bg-white border border-[#E6DFD1] text-[#57534A] hover:border-[#181715]/40 hover:text-[#181715]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-[#181715]/10 text-[#181715]"
                        : "bg-[#F4EFE4] text-[#8A8377]"
                    }`}
                  >
                    {counts[cat.key]}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="hidden md:block font-mono text-xs tracking-[0.08em] uppercase text-[#8A8377]">
            Click any frame to expand
          </p>
        </div>
      </div>

      {/* Full-Width Bento Mosaic Grid */}
      <div className="max-w-360 mx-auto px-4 sm:px-8 lg:px-12 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 grid-flow-dense auto-rows-62.5 sm:auto-rows-65 lg:auto-rows-68.75 gap-4">
          {filteredPhotos.map((photo, index) => {
            const isHeroTile = index % 8 === 0 || index % 8 === 5;

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={`group relative overflow-hidden rounded-2xl border border-[#E6DFD1] bg-[#F4EFE4] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B84B] cursor-zoom-in ${getBentoSpanClass(
                  index
                )}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority={index < 4}
                  sizes={
                    isHeroTile
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Subtle Bottom Scrim on Hover */}
                <div className="absolute inset-0 bg-linear-to-t from-[#181715]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Top-Left Category Pill */}
                <span className="absolute top-3.5 left-3.5 rounded-full bg-[#FCFBF7]/90 backdrop-blur-md border border-[#E6DFD1] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.08em] uppercase text-[#3E6359]">
                  {photo.category}
                </span>

                {/* Bottom Frosted Caption Pill on Hover */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="rounded-xl bg-[#FCFBF7]/92 backdrop-blur-md border border-[#E6DFD1] px-3.5 py-2.5">
                    <p className="text-sm font-medium text-[#181715]">
                      {photo.title}
                    </p>
                    {isHeroTile && (
                      <p className="mt-0.5 text-xs text-[#57534A] line-clamp-1">
                        {photo.caption}
                      </p>
                    )}
                  </div>

                  <span className="shrink-0 h-9 w-9 rounded-full bg-[#F2B84B] text-[#181715] flex items-center justify-center text-sm font-medium shadow-sm">
                    ↗
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[#181715]/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full mx-auto flex items-center justify-between text-[#FCFBF7]"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#EBF1EE] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#3E6359]">
                {activePhoto.category}
              </span>
              <span className="font-mono text-xs text-[#FCFBF7]/75">
                {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredPhotos.length).padStart(2, "0")}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="rounded-full border border-[#FCFBF7]/25 hover:border-[#F2B84B] hover:text-[#F2B84B] px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-[#FCFBF7] transition-colors cursor-pointer"
            >
              Close ✕
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full flex-1 my-4 mx-auto flex items-center justify-center"
          >
            <div className="relative w-full h-full max-h-[72vh] rounded-2xl overflow-hidden">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="95vw"
                className="object-contain"
                priority
              />
            </div>

            {filteredPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredPhotos.length) %
                        filteredPhotos.length
                    )
                  }
                  className="absolute left-2 sm:left-4 h-11 w-11 rounded-full bg-[#FCFBF7]/90 hover:bg-[#F2B84B] text-[#181715] flex items-center justify-center transition-colors cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                  }
                  className="absolute right-2 sm:right-4 h-11 w-11 rounded-full bg-[#FCFBF7]/90 hover:bg-[#F2B84B] text-[#181715] flex items-center justify-center transition-colors cursor-pointer"
                >
                  →
                </button>
              </>
            )}
          </div>

          {/* Bottom Caption Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full mx-auto text-center text-[#FCFBF7]"
          >
            <h3 className="font-serif text-xl sm:text-2xl font-medium">
              {activePhoto.title}
            </h3>
            <p className="mt-1 text-sm text-[#FCFBF7]/75">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}