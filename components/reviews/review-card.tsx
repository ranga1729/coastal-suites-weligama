import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { GuestReview } from "@/types/types";

const PLATFORM_LABELS: Record<GuestReview["platform"], string> = {
  airbnb: "Airbnb",
  booking: "Booking.com",
  google: "Google",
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

export default function ReviewCard({
  name,
  country,
  platform,
  rating,
  review,
  avatarSrc,
}: GuestReview) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-(--border-hairline) bg-(--bg-surface) p-5 transition-[border-color,box-shadow] duration-200 hover:border-(--accent-primary)/35 hover:shadow-[0_8px_24px_rgba(24,23,21,0.04)] sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <StarRating rating={rating} />
        <span className="inline-flex items-center rounded-full border border-(--border-hairline) bg-(--bg-canvas) px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-(--text-muted)">
          {PLATFORM_LABELS[platform]}
        </span>
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-(--text-secondary) sm:text-[15px]">
        &ldquo;{review}&rdquo;
      </p>

      <div className="mt-6 flex items-center gap-3 border-t border-(--border-hairline) pt-4">
        <Avatar size="lg" className="ring-1 ring-(--border-hairline)">
          {avatarSrc ? <AvatarImage src={avatarSrc} alt={name} /> : null}
          <AvatarFallback className="bg-(--accent-tint) font-medium text-(--text-primary)">
            {getInitial(name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-(--text-primary)">
            {name}
          </p>
          {country ? (
            <p className="mt-0.5 truncate text-xs text-(--text-muted)">{country}</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
