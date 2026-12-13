import { AlertTriangle, CalendarX2, CheckCircle2 } from "lucide-react";
import type { AvailabilityStatusBannerProps } from "@/types/availability";

export default function AvailabilityStatusBanner({
  searchResult,
}: AvailabilityStatusBannerProps) {
  const isFullMatch = searchResult.status === "full_match";
  const isPartial = searchResult.status === "partial_capacity";

  return (
    <div
      className={`mt-6 rounded-2xl border p-5 ${
        isFullMatch
          ? "border-(--status-success-border) bg-(--accent-botanical-bg) text-(--status-success-text)"
          : isPartial
          ? "border-(--status-warning-border) bg-(--accent-tint) text-(--text-primary)"
          : "border-(--status-danger-border) bg-(--status-danger-bg) text-(--status-danger-text-strong)"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3.5">
        {isFullMatch ? (
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-(--accent-botanical)" />
        ) : isPartial ? (
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-(--status-warning-text)" />
        ) : (
          <CalendarX2 className="mt-0.5 size-5 shrink-0 text-(--status-danger-text)" />
        )}

        <div>
          <h3 className="text-base font-semibold sm:text-lg">
            {searchResult.headline}
          </h3>
          <p className="mt-1 text-sm leading-relaxed opacity-90">
            {searchResult.message}
          </p>
        </div>
      </div>
    </div>
  );
}
