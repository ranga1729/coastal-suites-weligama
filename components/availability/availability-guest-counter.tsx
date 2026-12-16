"use client";

import { Minus, Plus, Users } from "lucide-react";
import { GUESTS_PER_SUITE, TOTAL_GUEST_CAPACITY } from "@/data/data";
import type { AvailabilityGuestCounterProps } from "@/types/availability";

export default function AvailabilityGuestCounter({
  guests,
  suitesNeeded,
  onDecrease,
  onIncrease,
}: AvailabilityGuestCounterProps) {
  return (
    <div className="xl:col-span-3">
      <div className="flex min-h-5 items-center justify-between">
        <span
          id="guests-label"
          className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-(--text-secondary)"
        >
          Guests
        </span>
        <span className="rounded-full bg-(--accent-botanical-bg) px-2 py-0.5 font-mono text-[10px] font-medium text-(--accent-botanical)">
          {suitesNeeded} {suitesNeeded === 1 ? "suite" : "suites"}
        </span>
      </div>
      <div
        role="group"
        aria-labelledby="guests-label"
        className="mt-1.5 flex min-h-15.5 items-center justify-between rounded-xl border border-(--border-hairline) bg-(--bg-canvas) px-3.5 py-2.5"
      >
        <div className="flex items-center gap-2">
          <Users className="size-4 text-(--accent-botanical)" />
          <div aria-live="polite">
            <p className="text-sm font-medium text-(--text-primary)">
              {guests} {guests === 1 ? "Guest" : "Guests"}
            </p>
            <p className="text-[10px] leading-tight text-(--text-muted)">
              Max {GUESTS_PER_SUITE} per suite
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Decrease guests"
            disabled={guests <= 1}
            onClick={onDecrease}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) transition-colors hover:border-(--text-primary) disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Increase guests"
            disabled={guests >= TOTAL_GUEST_CAPACITY}
            onClick={onIncrease}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) transition-colors hover:border-(--text-primary) disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
