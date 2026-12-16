"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Star, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { GuestReview } from "@/types/types";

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

type ReviewModalProps = {
  review: GuestReview;
  open: boolean;
  onClose: () => void;
};

export default function ReviewModal({ review, open, onClose }: ReviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const platform = PLATFORM_META[review.platform];

  return createPortal(
    <div
      className="fixed inset-0 z-80 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Review from ${review.name}`}
      style={{
        paddingTop: "max(1rem, env(safe-area-inset-top))",
        paddingRight: "max(1rem, env(safe-area-inset-right))",
        paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
        paddingLeft: "max(1rem, env(safe-area-inset-left))",
      }}
    >
      <button
        type="button"
        className="absolute inset-0 bg-[rgba(24,23,21,0.45)] backdrop-blur-[2px]"
        aria-label="Close review"
        onClick={onClose}
      />
      <Card className="relative z-10 max-h-full w-full max-w-lg overflow-y-auto border-(--border-hairline) bg-(--bg-surface) py-0 shadow-[0_20px_60px_rgba(24,23,21,0.18)] ring-0">
        <CardHeader className="flex flex-row items-start gap-4 border-b border-(--border-hairline) px-5 py-5 sm:px-6">
          <Avatar size="lg" className="mt-0.5 ring-1 ring-(--border-hairline)">
            {review.avatarSrc ? <AvatarImage src={review.avatarSrc} alt={review.name} /> : null}
            <AvatarFallback className="bg-(--accent-tint) font-medium text-(--text-primary)">
              {getInitial(review.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <CardTitle className="font-sans text-base font-medium text-(--text-primary)">
              {review.name}
            </CardTitle>
            {review.country ? (
              <p className="mt-1 text-sm text-(--text-muted)">{review.country}</p>
            ) : null}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <StarRating rating={review.rating} />
              <span className="inline-flex items-center gap-2 text-xs text-(--text-muted)">
                <Image
                  src={platform.logoSrc}
                  alt={platform.label}
                  width={16}
                  height={16}
                  className="size-4 object-contain"
                />
                <span>{platform.label}</span>
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-1 -mt-1 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-(--text-muted) transition-colors hover:bg-(--bg-subtle) hover:text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
            aria-label="Close"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </CardHeader>
        <CardContent className="px-5 py-5 sm:px-6 sm:py-6">
          <p className="text-sm leading-relaxed text-(--text-secondary) sm:text-[15px]">
            &ldquo;{review.review}&rdquo;
          </p>
        </CardContent>
      </Card>
    </div>,
    document.body,
  );
}
