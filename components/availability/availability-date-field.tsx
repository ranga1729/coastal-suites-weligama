"use client";

import { format, parseISO } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { AvailabilityDateFieldProps } from "@/types/availability";

export default function AvailabilityDateField({
  id,
  label,
  placeholder,
  value,
  open,
  today,
  minDate,
  defaultMonth,
  onOpenChange,
  onSelect,
}: AvailabilityDateFieldProps) {
  const selectedDate = value ? parseISO(value) : undefined;
  const labelId = `${id}-label`;

  return (
    <div className="xl:col-span-3">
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
            aria-labelledby={labelId}
            aria-haspopup="dialog"
            className="mt-1.5 flex w-full cursor-pointer items-center justify-between rounded-xl border border-(--border-hairline) bg-(--bg-canvas) px-3.5 py-2.5 text-left text-sm transition-colors hover:border-(--text-primary)/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
          >
            <span
              className={
                selectedDate
                  ? "font-medium text-(--text-primary)"
                  : "text-(--text-muted)"
              }
            >
              {selectedDate
                ? format(selectedDate, "EEE, MMM d, yyyy")
                : placeholder}
            </span>
            <CalendarIcon className="size-4 shrink-0 text-(--accent-botanical)" />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          aria-label={`${label} calendar`}
          className="w-auto rounded-2xl border-(--border-hairline) bg-(--bg-surface)"
        >
          <Calendar
            mode="single"
            today={today}
            className="[--cell-size:--spacing(9)] sm:[--cell-size:--spacing(10)]"
            selected={selectedDate}
            defaultMonth={defaultMonth}
            disabled={{ before: minDate }}
            onSelect={(date) => {
              if (!date) return;
              onSelect(date);
              onOpenChange(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
