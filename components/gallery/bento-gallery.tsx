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
  const [activeCategory, setActiveCategory] = useState<"all" | GalleryCategory>(
    "all",
  );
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
      other: GalleryPhotos.filter((p) => p.category === "other").length,
    };
  }, []);

  // Keyboard navigation when lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length,
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto: GalleryPhoto | null =
    lightboxIndex !== null ? (filteredPhotos[lightboxIndex] ?? null) : null;

  return (
    <>
      {/* Sticky Filter Bar */}
      <div className="sticky top-(--header-h) z-30 border-y border-(--border-hairline) bg-[rgba(252,251,247,0.94)] backdrop-blur-md">
        <div className="mx-auto flex max-w-360 flex-col gap-3 px-4 py-3 sm:px-8 sm:py-3.5 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div
            role="tablist"
            aria-label="Filter property gallery by space"
            className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0"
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
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-canvas) ${
                    isActive
                      ? "bg-(--accent-primary) text-(--text-primary)"
                      : "border border-(--border-hairline) bg-(--bg-surface) text-(--text-secondary) hover:border-(--accent-primary) hover:text-(--text-primary)"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[11px] ${
                      isActive
                        ? "bg-(--text-primary)/10 text-(--text-primary)"
                        : "bg-(--bg-subtle) text-(--text-muted)"
                    }`}
                  >
                    {counts[cat.key]}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="hidden font-mono text-xs uppercase tracking-[0.08em] text-(--text-muted) md:block">
            Tap any photo to expand
          </p>
        </div>
      </div>

      {/* Full-Width Bento Mosaic Grid */}
      <div className="mx-auto max-w-360 px-4 py-8 sm:px-8 md:py-12 lg:px-12">
        <div className="grid grid-flow-dense auto-rows-[minmax(14.5rem,auto)] grid-cols-1 gap-4 sm:auto-rows-[minmax(16rem,auto)] sm:grid-cols-2 lg:auto-rows-68.75 lg:grid-cols-12">
          {filteredPhotos.map((photo, index) => {
            const isHeroTile = index % 8 === 0 || index % 8 === 5;

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open photo: ${photo.title}`}
                className={`group relative min-h-58 overflow-hidden rounded-2xl border border-(--border-hairline) bg-(--bg-subtle) text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-canvas) ${getBentoSpanClass(
                  index,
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

                {/* Bottom Scrim */}
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent opacity-85 transition-opacity duration-300 [@media(hover:hover)]:opacity-55 [@media(hover:hover)]:group-hover:opacity-100" />

                {/* Top-Left Category Pill */}
                <span className="absolute left-3.5 top-3.5 rounded-full border border-(--border-hairline) bg-[rgba(252,251,247,0.92)] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-(--accent-botanical) backdrop-blur-md">
                  {photo.category}
                </span>

                {/* Caption (always visible on touch/mobile, richer on hover devices) */}
                <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-3 transition-all duration-300 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-90 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                  <div className="min-w-0 rounded-xl border border-(--border-hairline) bg-[rgba(252,251,247,0.94)] px-3.5 py-2.5 backdrop-blur-md">
                    <p className="text-sm font-medium text-(--text-primary)">
                      {photo.title}
                    </p>
                    <p
                      className={`mt-0.5 text-xs leading-relaxed text-(--text-secondary) ${
                        isHeroTile ? "line-clamp-2 sm:line-clamp-1" : "line-clamp-1"
                      } [@media(hover:hover)]:line-clamp-2`}
                    >
                      {photo.caption}
                    </p>
                  </div>

                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-(--accent-primary) text-sm font-medium text-(--text-primary) shadow-sm"
                    aria-hidden="true"
                  >
                    +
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
          className="fixed inset-0 z-50 flex flex-col bg-[rgba(24,23,21,0.94)] p-3 backdrop-blur-md sm:p-6"
          style={{
            paddingTop: "max(0.75rem, env(safe-area-inset-top))",
            paddingRight: "max(0.75rem, env(safe-area-inset-right))",
            paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
            paddingLeft: "max(0.75rem, env(safe-area-inset-left))",
          }}
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 text-(--bg-canvas)"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="shrink-0 rounded-full bg-(--accent-botanical-bg) px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-(--accent-botanical)">
                {activePhoto.category}
              </span>
              <span className="font-mono text-xs text-[rgba(252,251,247,0.75)]">
                {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredPhotos.length).padStart(2, "0")}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-[rgba(252,251,247,0.28)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-(--bg-canvas) transition-colors hover:border-(--accent-primary) hover:text-(--accent-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-black/30 cursor-pointer"
            >
              Close
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto my-3 flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center sm:my-4"
          >
            <div className="relative h-full max-h-[72svh] min-h-56 w-full overflow-hidden rounded-2xl bg-black/15 sm:min-h-72">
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
                        filteredPhotos.length,
                    )
                  }
                  className="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(252,251,247,0.92)] text-(--text-primary) transition-colors hover:bg-(--accent-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-black/30 cursor-pointer sm:left-4"
                >
                  <span aria-hidden="true">&larr;</span>
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                  }
                  className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(252,251,247,0.92)] text-(--text-primary) transition-colors hover:bg-(--accent-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-black/30 cursor-pointer sm:right-4"
                >
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </>
            )}
          </div>

          {/* Bottom Caption Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto w-full max-w-3xl px-1 text-center text-(--bg-canvas)"
          >
            <h3 className="font-serif text-xl font-medium sm:text-2xl">
              {activePhoto.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[rgba(252,251,247,0.78)]">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
