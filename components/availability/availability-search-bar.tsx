"use client";

import { useState, type FormEvent } from "react";
import { addDays, format, parseISO } from "date-fns";
import { RotateCcw, Search } from "lucide-react";
import { GUESTS_PER_SUITE, TOTAL_GUEST_CAPACITY } from "@/data/data";
import AvailabilityDateField from "./availability-date-field";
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

  const [checkInOpen, setCheckInOpen] = useState(false);
  const [checkOutOpen, setCheckOutOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const checkInValue = checkIn ? parseISO(checkIn) : undefined;
  const checkOutValue = checkOut ? parseISO(checkOut) : undefined;

  const suitesNeeded = Math.max(1, Math.ceil(guests / GUESTS_PER_SUITE));
  const minCheckOutDate = addDays(checkInValue ?? today, 1);

  const handleSelectCheckIn = (date: Date) => {
    const nextCheckIn = format(date, "yyyy-MM-dd");
    setCheckIn(nextCheckIn);
    setFormError(null);

    if (!checkOut || checkOut <= nextCheckIn) {
      setCheckOut(format(addDays(date, 1), "yyyy-MM-dd"));
    }

    setCheckOutOpen(true);
  };

  const handleSelectCheckOut = (date: Date) => {
    setCheckOut(format(date, "yyyy-MM-dd"));
    setFormError(null);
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
        <AvailabilityDateField
          id="check-in"
          label="Check-In Date"
          placeholder="Select arrival date"
          value={checkIn}
          open={checkInOpen}
          today={today}
          minDate={today}
          defaultMonth={checkInValue ?? today}
          onOpenChange={setCheckInOpen}
          onSelect={handleSelectCheckIn}
        />

        <AvailabilityDateField
          id="check-out"
          label="Check-Out Date"
          placeholder="Select departure date"
          value={checkOut}
          open={checkOutOpen}
          today={today}
          minDate={minCheckOutDate}
          defaultMonth={checkOutValue ?? checkInValue ?? today}
          onOpenChange={setCheckOutOpen}
          onSelect={handleSelectCheckOut}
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
            <span>Check Availability</span>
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
