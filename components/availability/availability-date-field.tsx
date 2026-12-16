"use client";

import { format, parseISO } from "date-fns";
import { CalendarIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useMediaQuery } from "@/lib/use-media-query";
import type { AvailabilityDateRangeFieldProps } from "@/types/availability";

function formatDateValue(value: string): string {
  return format(parseISO(value), "EEE, MMM d, yyyy");
}

export default function AvailabilityDateRangeField({
  id,
  label,
  checkIn,
  checkOut,
  open,
  today,
  defaultMonth,
  onOpenChange,
  onSelectRange,
}: AvailabilityDateRangeFieldProps) {
  const selectedRange: DateRange | undefined = checkIn
    ? {
        from: parseISO(checkIn),
        to: checkOut ? parseISO(checkOut) : undefined,
      }
    : undefined;
  const showTwoMonths = useMediaQuery("(min-width: 640px)");

  const labelId = `${id}-label`;

  return (
    <div className="md:col-span-2 xl:col-span-6">
      <span
        id={labelId}
        className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-(--text-secondary)"
      >
        {label}
      </span>
      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverTrigger asChild>
          <button
            type="button"
            id={id}
            aria-labelledby={labelId}
            aria-haspopup="dialog"
            className="mt-1.5 flex min-h-15.5 w-full cursor-pointer items-center gap-3 rounded-xl border border-(--border-hairline) bg-(--bg-canvas) px-3.5 py-2.5 text-left text-sm transition-colors hover:border-(--text-primary)/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
          >
            <span className="grid min-w-0 flex-1 grid-cols-2 gap-3">
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-(--text-muted)">
                  Check-in
                </span>
                <span
                  className={
                    checkIn
                      ? "block truncate font-medium text-(--text-primary)"
                      : "block truncate text-(--text-muted)"
                  }
                >
                  {checkIn ? formatDateValue(checkIn) : "Add date"}
                </span>
              </span>

              <span className="min-w-0 border-l border-(--border-hairline) pl-3">
                <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-(--text-muted)">
                  Check-out
                </span>
                <span
                  className={
                    checkOut
                      ? "block truncate font-medium text-(--text-primary)"
                      : "block truncate text-(--text-muted)"
                  }
                >
                  {checkOut ? formatDateValue(checkOut) : "Add date"}
                </span>
              </span>
            </span>

            <CalendarIcon className="size-4 shrink-0 text-(--accent-botanical)" />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          aria-label="Select check-in and check-out dates"
          className="w-auto rounded-2xl border-(--border-hairline) bg-(--bg-surface) p-1 sm:p-4"
        >
          <Calendar
            mode="range"
            defaultMonth={defaultMonth}
            selected={selectedRange}
            onSelect={onSelectRange}
            numberOfMonths={showTwoMonths ? 2 : 1}
            disabled={{ before: today }}
            className="p-0 [--cell-size:--spacing(11)] sm:p-3 sm:[--cell-size:--spacing(10)]"
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
