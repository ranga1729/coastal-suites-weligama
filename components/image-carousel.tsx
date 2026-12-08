"use client";

import { useEffect, useState } from "react";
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
import { CarouselImage } from "@/types/types";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-creative";

type ImageCarouselProps = {
  images: CarouselImage[];
  autoplay?: boolean;
};

export default function ImageCarousel({
  images,
  autoplay = true,
}: ImageCarouselProps) {
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!images || images.length === 0) return null;

  // Static SSR fallback for instant LCP & zero Next.js 16 prerender errors
  if (!mounted) {
    const first = images[0];
    return (
      <div className="relative w-full h-full bg-[#0F3547] overflow-hidden">
        <Image
          src={first.src}
          alt={first.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover scale-105"
        />
        <div className="absolute inset-0 bg-[#0B222E]/45" />
        <SlideOverlay image={first} />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#0F3547] overflow-hidden select-none">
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
            shadow: true,
            translate: ["-28%", 0, -120],
            scale: 0.94,
            opacity: 0.45,
          },
          next: {
            translate: ["100%", 0, 0],
            scale: 1.04,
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
        className="w-full h-full super-flow-swiper"
      >
        {images.map((image, index) => (
          <SwiperSlide key={`${image.src}-${index}`} className="overflow-hidden">
            <div className="relative w-full h-full overflow-hidden">
              {/* Parallax Image Layer */}
              <div
                className="absolute inset-0 w-full h-full"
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

              {/* Deep Ocean Atmospheric Veil for text contrast */}
              <div className="absolute inset-0 bg-[#0B222E]/45" />

              {/* Editorial Content Layer */}
              <SlideOverlay image={image} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Bottom Editorial Control Bar */}
      <div className="absolute bottom-8 inset-x-0 z-20 pointer-events-none">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Monospace Slide Counter */}
          <div className="font-mono text-xs tracking-[0.08em] uppercase text-[#F7F5F0]/80">
            <span className="text-[#E5A93C]">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>{" "}
            / {String(images.length).padStart(2, "0")}
          </div>

          {/* Pagination Bullets */}
          <div className="hero-pagination pointer-events-auto flex items-center gap-2.5" />

          {/* Minimalist Prev / Next Arrows */}
          <div className="pointer-events-auto flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous slide"
              className="hero-prev h-11 w-11 rounded-full border border-[#F7F5F0]/30 text-[#F7F5F0] flex items-center justify-center transition-colors hover:border-[#E5A93C] hover:text-[#E5A93C] cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="hero-next h-11 w-11 rounded-full border border-[#F7F5F0]/30 text-[#F7F5F0] flex items-center justify-center transition-colors hover:border-[#E5A93C] hover:text-[#E5A93C] cursor-pointer"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideOverlay({ image }: { image: CarouselImage }) {
  return (
    <div className="relative z-10 h-full max-w-[1360px] mx-auto px-6 md:px-12 flex flex-col justify-center text-left">
      <div className="max-w-3xl">
        {image.eyebrow && (
          <p
            data-swiper-parallax="-120"
            className="font-mono text-xs md:text-[13px] tracking-[0.08em] uppercase text-[#E5A93C] mb-5"
          >
            {image.eyebrow}
          </p>
        )}

        <h1
          data-swiper-parallax="-240"
          className="font-serif font-medium text-[#F7F5F0] text-[clamp(42px,6.5vw,92px)] leading-[0.98] tracking-[-0.025em]"
        >
          {image.title}
        </h1>

        {image.subtitle && (
          <p
            data-swiper-parallax="-320"
            className="mt-6 text-base md:text-xl text-[#F7F5F0]/80 max-w-xl leading-relaxed"
          >
            {image.subtitle}
          </p>
        )}

        {image.ctaLabel && image.ctaHref && (
          <div data-swiper-parallax="-380" className="mt-9">
            <Link
              href={image.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#E5A93C] px-7 py-3.5 text-[15px] font-medium text-[#0B222E] transition-colors hover:bg-[#F0BE59]"
            >
              {image.ctaLabel}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}