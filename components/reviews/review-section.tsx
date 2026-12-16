"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GUEST_REVIEWS } from "@/data/data";
import ReviewCard from "@/components/reviews/review-card";

export default function ReviewSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const element = carouselRef.current;
    if (!element) return;
    setCanScrollLeft(element.scrollLeft > 1);
    setCanScrollRight(element.scrollLeft + element.clientWidth < element.scrollWidth - 1);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, []);

  const scrollReviews = (direction: "left" | "right") => {
    const element = carouselRef.current;
    if (!element) return;
    const card = element.querySelector<HTMLElement>("[data-review-card]");
    const distance = (card?.offsetWidth ?? 320) + 16;
    element.scrollBy({ left: direction === "left" ? -distance : distance, behavior: "smooth" });
  };

  return (
    <section
      id="reviews"
      aria-label="Guest reviews"
      className="w-full scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-canvas) py-16 text-(--text-primary) sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-340 px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--accent-botanical)">
              Guest reviews
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-balance text-(--text-primary) sm:text-4xl">
              Loved by travelers who came for the coast.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-(--text-secondary) sm:text-base">
              Real stays, real impressions, from guests who chose our quiet
              garden suites near Weligama Bay.
            </p>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <div className="flex items-center gap-3 lg:justify-end">
              <p className="font-serif text-3xl font-medium leading-none text-(--text-primary)">
                5.0
              </p>
              <div>
                <p className="text-sm font-medium text-(--text-primary)">
                  Guest favorite feel
                </p>
                <p className="mt-0.5 text-xs text-(--text-muted)">
                  Based on recent guest feedback
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={carouselRef}
          onScroll={updateScrollState}
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scrollbar-none [&::-webkit-scrollbar]:hidden sm:gap-5"
          aria-label="Guest review carousel"
        >
          {GUEST_REVIEWS.map((review) => (
            <div
              key={review.id}
              data-review-card
              className="w-[calc(100vw-2.5rem)] max-w-[20rem] shrink-0 snap-start sm:w-84 sm:max-w-none lg:w-88"
            >
              <ReviewCard {...review} />
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-(--text-muted)">
            {GUEST_REVIEWS.length} guest reviews
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollReviews("left")}
              disabled={!canScrollLeft}
              aria-label="Previous reviews"
              className="inline-flex size-11 items-center justify-center rounded-full border border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) transition-colors hover:border-(--accent-primary) hover:bg-(--accent-tint) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollReviews("right")}
              disabled={!canScrollRight}
              aria-label="Next reviews"
              className="inline-flex size-11 items-center justify-center rounded-full border border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) transition-colors hover:border-(--accent-primary) hover:bg-(--accent-tint) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
