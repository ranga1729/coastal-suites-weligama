import { format, parseISO } from "date-fns";
import { CalendarCheck2, Users } from "lucide-react";
import type { AvailabilitySummaryHeaderProps } from "@/types/availability";

export default function AvailabilitySummaryHeader({
  searchResult,
}: AvailabilitySummaryHeaderProps) {
  const formattedCheckIn = format(
    parseISO(searchResult.query.checkIn),
    "EEE, MMM d, yyyy"
  );
  const formattedCheckOut = format(
    parseISO(searchResult.query.checkOut),
    "EEE, MMM d, yyyy"
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-(--border-hairline) pb-5">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-(--accent-botanical)">
          Availability Summary
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-(--text-primary)">
          {formattedCheckIn} — {formattedCheckOut}
        </h2>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-(--border-hairline) bg-(--bg-canvas) px-3.5 py-1.5 text-xs font-medium text-(--text-primary)">
          <CalendarCheck2 className="size-3.5 text-(--accent-botanical)" />
          {searchResult.nightsCount}{" "}
          {searchResult.nightsCount === 1 ? "Night" : "Nights"}
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-(--border-hairline) bg-(--bg-canvas) px-3.5 py-1.5 text-xs font-medium text-(--text-primary)">
          <Users className="size-3.5 text-(--accent-botanical)" />
          {searchResult.query.guests}{" "}
          {searchResult.query.guests === 1 ? "Guest" : "Guests"} (
          {searchResult.roomsRequired}{" "}
          {searchResult.roomsRequired === 1 ? "suite" : "suites"} needed)
        </span>
      </div>
    </div>
  );
}
