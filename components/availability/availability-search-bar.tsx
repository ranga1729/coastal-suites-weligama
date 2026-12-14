"use client";

import { useState, type FormEvent } from "react";
import { format, parseISO } from "date-fns";
import { RotateCcw, Search } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { GUESTS_PER_SUITE, TOTAL_GUEST_CAPACITY } from "@/data/data";
import AvailabilityDateRangeField from "./availability-date-field";
import AvailabilityGuestCounter from "./availability-guest-counter";
import {
  AvailabilitySearchSchema,
  type AvailabilitySearchBarProps,
  type IsoDateString,
} from "@/types/availability";

export default function AvailabilitySearchBar({
  initialQuery,
  today,
  onSearch,
  onClear,
}: AvailabilitySearchBarProps) {
  const [checkIn, setCheckIn] = useState<IsoDateString | "">(
    initialQuery?.checkIn ?? ""
  );
  const [checkOut, setCheckOut] = useState<IsoDateString | "">(
    initialQuery?.checkOut ?? ""
  );
  const [guests, setGuests] = useState<number>(
    initialQuery?.guests ?? GUESTS_PER_SUITE
  );

  const [dateOpen, setDateOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const checkInValue = checkIn ? parseISO(checkIn) : undefined;
  const suitesNeeded = Math.max(1, Math.ceil(guests / GUESTS_PER_SUITE));

  const handleRangeSelect = (range: DateRange | undefined) => {
    setFormError(null);

    if (!range?.from) {
      setCheckIn("");
      setCheckOut("");
      return;
    }

    const nextCheckIn = format(range.from, "yyyy-MM-dd") as IsoDateString;
    const nextCheckOut = range.to
      ? (format(range.to, "yyyy-MM-dd") as IsoDateString)
      : "";

    // Ignore a same-day (0-night) selection; schema requires checkout after check-in.
    if (nextCheckOut && nextCheckOut === nextCheckIn) {
      setCheckIn(nextCheckIn);
      setCheckOut("");
      return;
    }

    setCheckIn(nextCheckIn);
    setCheckOut(nextCheckOut);

    if (nextCheckIn && nextCheckOut) {
      setDateOpen(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = AvailabilitySearchSchema.safeParse({
      checkIn,
      checkOut,
      guests,
    });

    if (!parsed.success) {
      setFormError(
        parsed.error.issues[0]?.message ??
          "Please select valid check-in and check-out dates."
      );
      return;
    }

    setFormError(null);
    onSearch(parsed.data);
  };

  const handleReset = () => {
    setCheckIn("");
    setCheckOut("");
    setGuests(GUESTS_PER_SUITE);
    setDateOpen(false);
    setFormError(null);
    onClear();
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Search suite availability by dates and guests"
      className="rounded-2xl border border-(--border-hairline) bg-(--bg-surface) p-4 shadow-xs sm:p-6"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 xl:items-end">
        <AvailabilityDateRangeField
          id="stay-dates"
          label="Check-in / Check-out"
          checkIn={checkIn}
          checkOut={checkOut}
          open={dateOpen}
          today={today}
          defaultMonth={checkInValue ?? today}
          onOpenChange={setDateOpen}
          onSelectRange={handleRangeSelect}
        />

        <AvailabilityGuestCounter
          guests={guests}
          suitesNeeded={suitesNeeded}
          onDecrease={() => setGuests((value) => Math.max(1, value - 1))}
          onIncrease={() =>
            setGuests((value) => Math.min(TOTAL_GUEST_CAPACITY, value + 1))
          }
        />

        {/* Primary Search CTA */}
        <div className="flex items-center gap-2 md:col-span-2 xl:col-span-3">
          <button
            type="submit"
            className="flex h-11.5 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-(--accent-primary) px-5 text-sm font-semibold text-(--text-primary) transition-colors hover:bg-(--accent-hover)"
          >
            <Search className="size-4" />
            <span>Check Dates</span>
          </button>

          {(checkIn || checkOut || initialQuery) && (
            <button
              type="button"
              onClick={handleReset}
              title="Reset search"
              aria-label="Reset search"
              className="flex h-11.5 w-11.5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--border-hairline) bg-(--bg-canvas) text-(--text-secondary) transition-colors hover:border-(--text-primary) hover:text-(--text-primary)"
            >
              <RotateCcw className="size-4" />
            </button>
          )}
        </div>
      </div>

      {/* Inline Validation Message */}
      {formError && (
        <p
          role="alert"
          className="mt-3 rounded-xl border border-(--status-danger-border) bg-(--status-danger-bg) px-3.5 py-2 text-xs font-medium text-(--status-danger-text)"
        >
          {formError}
        </p>
      )}
    </form>
  );
}
