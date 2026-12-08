"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Autoplay,
  Keyboard,
  Parallax,
  EffectCreative,
} from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CarouselImage } from "@/types/types";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-creative";

type ImageCarouselProps = {
  images: CarouselImage[];
  autoplay?: boolean;
};

const emptySubscribe = () => () => {};

export default function ImageCarousel({
  images,
  autoplay = true,
}: ImageCarouselProps) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) return null;

  // Static SSR fallback for instant LCP & zero Next.js 16 prerender errors
  if (!mounted) {
    const first = images[0];
    return (
      <div className="relative h-full min-h-svh w-full overflow-hidden bg-(--bg-subtle)">
        <Image
          src={first.src}
          alt={first.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(24, 23, 21, 0.28)" }}
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-[rgba(24,23,21,0.35)] to-transparent" aria-hidden="true" />
        <SlideOverlay image={first} />
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-svh w-full overflow-hidden bg-(--bg-subtle) select-none">
      <Swiper
        modules={[
          Navigation,
          Pagination,
          Autoplay,
          Keyboard,
          Parallax,
          EffectCreative,
        ]}
        speed={1100}
        parallax
        grabCursor
        watchSlidesProgress
        effect="creative"
        creativeEffect={{
          limitProgress: 2,
          prev: {
            shadow: false,
            translate: ["-24%", 0, -1],
            scale: 0.96,
            opacity: 0.55,
          },
          next: {
            translate: ["100%", 0, 0],
            scale: 1.03,
          },
        }}
        keyboard={{ enabled: true }}
        loop={images.length > 1}
        autoplay={
          autoplay
            ? { delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }
            : false
        }
        navigation={{
          nextEl: ".hero-next",
          prevEl: ".hero-prev",
        }}
        pagination={{
          el: ".hero-pagination",
          clickable: true,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="super-flow-swiper h-full w-full"
      >
        {images.map((image, index) => (
          <SwiperSlide key={`${image.src}-${index}`} className="overflow-hidden">
            <div className="relative h-full min-h-svh w-full overflow-hidden">
              {/* Parallax image layer */}
              <div
                className="absolute inset-0 h-full w-full"
                data-swiper-parallax="22%"
                data-swiper-parallax-scale="1.08"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  className="object-cover"
                />
              </div>

              {/* DESIGN.md: subtle translucent scrim for full-bleed hero legibility */}
              <div
                className="absolute inset-0"
                style={{ backgroundColor: "rgba(24, 23, 21, 0.28)" }}
                aria-hidden="true"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-[rgba(24,23,21,0.40)] to-transparent"
                aria-hidden="true"
              />

              <SlideOverlay image={image} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Bottom editorial control bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 pb-7 pt-16 sm:pb-8">
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-4 px-5 md:px-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FCFBF7]/80">
            <span className="text-(--accent-primary)">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>{" "}
            <span className="text-[#FCFBF7]/45">/</span>{" "}
            {String(images.length).padStart(2, "0")}
          </div>

          <div className="hero-pagination pointer-events-auto flex items-center gap-2.5" />

          <div className="pointer-events-auto hidden items-center gap-3 sm:flex">
            <button
              type="button"
              aria-label="Previous slide"
              className="hero-prev inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FCFBF7]/35 text-[#FCFBF7] transition-colors duration-200 hover:border-(--accent-primary) hover:bg-[rgba(252,251,247,0.08)] hover:text-(--accent-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="hero-next inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FCFBF7]/35 text-[#FCFBF7] transition-colors duration-200 hover:border-(--accent-primary) hover:bg-[rgba(252,251,247,0.08)] hover:text-(--accent-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideOverlay({ image }: { image: CarouselImage }) {
  return (
    <div className="relative z-10 flex h-full min-h-svh w-full items-end">
      <div className="mx-auto w-full max-w-7xl px-5 pb-28 pt-28 md:px-8 md:pb-32 md:pt-32">
        <div className="max-w-3xl">
          {image.eyebrow && (
            <p
              data-swiper-parallax="-120"
              className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-(--accent-primary) md:text-xs"
            >
              {image.eyebrow}
            </p>
          )}

          <h1
            data-swiper-parallax="-240"
            className="font-serif text-[clamp(2.5rem,7vw,5.75rem)] font-medium leading-[0.96] tracking-tight text-[#FCFBF7] text-balance"
          >
            {image.title}
          </h1>

          {image.subtitle && (
            <p
              data-swiper-parallax="-320"
              className="mt-6 max-w-xl text-base leading-relaxed text-[#FCFBF7]/82 md:text-lg"
            >
              {image.subtitle}
            </p>
          )}

          {image.ctaLabel && image.ctaHref && (
            <div data-swiper-parallax="-380" className="mt-9">
              <Link
                href={image.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-(--accent-primary) px-7 py-3.5 text-[15px] font-medium text-(--text-primary) transition-colors duration-200 hover:bg-(--accent-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              >
                {image.ctaLabel}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
