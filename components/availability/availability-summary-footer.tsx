import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AvailabilitySummaryFooterProps } from "@/types/availability";

export default function AvailabilitySummaryFooter({
  searchResult,
  selectedCombination,
}: AvailabilitySummaryFooterProps) {
  const params = new URLSearchParams({
    checkIn: searchResult.query.checkIn,
    checkOut: searchResult.query.checkOut,
    guests: String(searchResult.query.guests),
  });

  if (selectedCombination) {
    params.set("suites", selectedCombination.suiteIds.join(","));
    params.set("selection", selectedCombination.label);
  }

  return (
    <div className="mt-7 border-red-500 flex flex-col gap-4 border-t border-(--border-hairline) pt-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs leading-relaxed text-(--text-secondary)">
        Calendars sync automatically with Airbnb &amp; Booking.com every 15
        minutes. Send a direct inquiry to confirm and lock in your dates.
      </p>

      <Link
        href={`/?${params.toString()}#plan-your-stay`}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-(--accent-primary) px-6 py-3 text-sm font-semibold text-(--text-primary) transition-colors hover:bg-(--accent-hover)"
      >
        <span>
          {selectedCombination
            ? `Request ${selectedCombination.label}`
            : "Inquire About Flexible Dates"}
        </span>
        <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
