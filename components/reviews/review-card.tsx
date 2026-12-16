"use client";

import { useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { GuestReview } from "@/types/types";
import ReviewModal from "./review-modal";

const PLATFORM_META: Record<GuestReview["platform"], { label: string; logoSrc: string }> = {
  airbnb: { label: "Airbnb", logoSrc: "/review-platforms/airbnb.png" },
  booking: { label: "Booking.com", logoSrc: "/review-platforms/booking.png" },
  google: { label: "Google", logoSrc: "/review-platforms/google.png" },
};

function getInitial(name: string) {
  const trimmed = name.trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : "?";
}

function StarRating({ rating }: { rating: number }) {
  const safeRating = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div
      className="flex items-center gap-0.5 text-(--accent-primary)"
      aria-label={`${safeRating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = index < safeRating;
        return (
          <Star
            key={index}
            className={cn("size-3.5", filled ? "fill-current" : "text-(--border-hairline)")}
            aria-hidden="true"
            strokeWidth={1.75}
          />
        );
      })}
    </div>
  );
}

export default function ReviewCard(props: GuestReview) {
  const { name, country, platform, rating, review, avatarSrc } = props;
  const [open, setOpen] = useState(false);
  const platformMeta = PLATFORM_META[platform];
  const isLong = review.length > 150;

  return (
    <>
      <article className="flex h-full min-h-[220px] flex-col rounded-2xl border border-(--border-hairline) bg-(--bg-surface) p-5 transition-[border-color,box-shadow] duration-200 hover:border-(--accent-primary)/35 hover:shadow-[0_8px_24px_rgba(24,23,21,0.04)]">
        <div className="flex items-center gap-3">
          <Avatar size="lg" className="ring-1 ring-(--border-hairline)">
            {avatarSrc ? <AvatarImage src={avatarSrc} alt={name} /> : null}
            <AvatarFallback className="bg-(--accent-tint) font-medium text-(--text-primary)">
              {getInitial(name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-(--text-primary)">{name}</p>
            {country ? <p className="mt-0.5 truncate text-xs text-(--text-muted)">{country}</p> : null}
          </div>
        </div>

        <div className="mt-4 flex-1">
          <p className="text-sm leading-relaxed text-(--text-secondary) [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:4] overflow-hidden">
            &ldquo;{review}&rdquo;
          </p>
          {isLong ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="mt-2 inline-flex min-h-11 items-center rounded-sm text-xs font-medium text-(--accent-botanical) underline decoration-(--accent-botanical)/35 underline-offset-4 transition-colors hover:text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-surface)"
            >
              Read more
            </button>
          ) : null}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <StarRating rating={rating} />
          <span className="inline-flex items-center" title={platformMeta.label}>
            <Image
              src={platformMeta.logoSrc}
              alt={platformMeta.label}
              width={18}
              height={18}
              className="size-[18px] object-contain"
            />
          </span>
        </div>
      </article>

      <ReviewModal review={props} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
