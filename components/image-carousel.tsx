// components/image-carousel.tsx
"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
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
import HeroBookingCta from "@/components/hero-booking-cta";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-creative";

type ImageCarouselProps = {
  images: CarouselImage[];
  autoplay?: boolean;
};

const emptySubscribe = () => () => {};

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

// Change to "h-[calc(100svh-3.5rem)]" (matching your header height)
// if your <Header /> sits in normal flow above the hero instead of fixed/overlay.
const HERO_HEIGHT_CLASS = "h-svh min-h-[540px]";

export default function ImageCarousel({
  images,
  autoplay = true,
}: ImageCarouselProps) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) return null;

  // Static SSR fallback — matches exact control height to prevent layout shift on mount
  if (!mounted) {
    const first = images[0];
    return (
      <div
        className={`relative ${HERO_HEIGHT_CLASS} w-full overflow-hidden bg-(--bg-subtle)`}
      >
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
        <div
          className="absolute inset-x-0 bottom-0 h-72 bg-linear-to-t from-[rgba(24,23,21,0.52)] via-[rgba(24,23,21,0.18)] to-transparent"
          aria-hidden="true"
        />
        <SlideOverlay image={first} isHeroHeading />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-6 sm:px-8 sm:pb-7">
            <HeroBookingCta className="pointer-events-auto" />
            <div className="min-h-11" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative ${HERO_HEIGHT_CLASS} w-full overflow-hidden bg-(--bg-subtle) select-none`}
    >
      <Swiper
        key={prefersReducedMotion ? "reduced" : "motion"}
        modules={[
          Navigation,
          Pagination,
          Autoplay,
          Keyboard,
          Parallax,
          EffectCreative,
        ]}
        speed={prefersReducedMotion ? 0 : 1100}
        parallax={!prefersReducedMotion}
        grabCursor={!prefersReducedMotion}
        watchSlidesProgress
        effect={prefersReducedMotion ? "slide" : "creative"}
        creativeEffect={{
          limitProgress: 2,
          prev: {
            shadow: false,
            translate: ["-20%", 0, -1],
            scale: 0.98,
            opacity: 0.65,
          },
          next: {
            translate: ["100%", 0, 0],
            scale: 1.02,
          },
        }}
        keyboard={{ enabled: true }}
        loop={images.length > 1}
        autoplay={
          autoplay && !prefersReducedMotion
            ? {
                delay: 5500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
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
          <SwiperSlide
            key={`${image.src}-${index}`}
            className="h-full overflow-hidden"
          >
            <div className="relative h-full w-full overflow-hidden">
              {/* Parallax image layer: 1.22 scale = 11% bleed per side to cover 10% parallax shift */}
              <div
                className="absolute inset-0 h-full w-full"
                data-swiper-parallax={prefersReducedMotion ? undefined : "10%"}
                data-swiper-parallax-scale={
                  prefersReducedMotion ? undefined : "1.22"
                }
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>

              <div
                className="absolute inset-0"
                style={{ backgroundColor: "rgba(24, 23, 21, 0.28)" }}
                aria-hidden="true"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-80 bg-linear-to-t from-[rgba(24,23,21,0.58)] via-[rgba(24,23,21,0.22)] to-transparent sm:h-72"
                aria-hidden="true"
              />

              <SlideOverlay image={image} isHeroHeading={index === 0} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Fixed booking CTA + balanced bottom controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-6 sm:px-8 sm:pb-7">
          <HeroBookingCta className="pointer-events-auto" />

          <div className="pointer-events-none flex items-center justify-between gap-4 sm:grid sm:grid-cols-[1fr_auto_1fr]">
            <div className="shrink-0 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-[#FCFBF7]/85 sm:justify-self-start">
              <span className="text-(--accent-primary)">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>{" "}
              <span className="text-[#FCFBF7]/45">/</span>{" "}
              {String(images.length).padStart(2, "0")}
            </div>

            <div className="hero-pagination pointer-events-auto flex min-h-11 items-center justify-center gap-2.5 sm:justify-self-center" />

            <div className="pointer-events-auto hidden shrink-0 items-center gap-3 sm:flex sm:justify-self-end">
              <button
                type="button"
                aria-label="Previous slide"
                className="hero-prev inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FCFBF7]/35 bg-[rgba(24,23,21,0.18)] text-[#FCFBF7] backdrop-blur-sm transition-colors duration-200 hover:border-(--accent-primary) hover:bg-[rgba(252,251,247,0.12)] hover:text-(--accent-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                className="hero-next inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FCFBF7]/35 bg-[rgba(24,23,21,0.18)] text-[#FCFBF7] backdrop-blur-sm transition-colors duration-200 hover:border-(--accent-primary) hover:bg-[rgba(252,251,247,0.12)] hover:text-(--accent-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
              >
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideOverlay({
  image,
  isHeroHeading = false,
}: {
  image: CarouselImage;
  isHeroHeading?: boolean;
}) {
  const HeadingTag = isHeroHeading ? "h1" : "h2";

  return (
    <div className="relative z-10 flex h-full w-full items-end">
      <div className="mx-auto w-full max-w-7xl px-5 pb-48 pt-20 sm:px-8 sm:pb-44 sm:pt-24">
        <div className="max-w-3xl">
          <HeadingTag
            data-swiper-parallax="-180"
            className="font-serif text-[clamp(2.1rem,min(6.5vw,9svh),5rem)] font-medium leading-[0.98] tracking-tight text-balance text-[#FCFBF7]"
          >
            {image.title}
          </HeadingTag>

          {image.subtitle && (
            <p
              data-swiper-parallax="-240"
              className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-[#FCFBF7]/85 sm:mt-5 sm:text-base md:text-lg"
            >
              {image.subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}