"use client";

import { useMemo } from "react";
import { parseISO } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import CalendarLegend from "./suite-calendar-legend";
import SuiteSyncBadge from "./suite-sync-badge";
import { getRequestedNights } from "@/lib/availability-engine";
import { useMediaQuery } from "@/lib/use-media-query";
import type { SuiteCalendarPanelProps } from "@/types/availability";

export default function SuiteCalendarPanel({
  suiteInfo,
  bookedDates,
  syncStatus,
  sources,
  lastSyncedAt,
  today,
  defaultMonth,
  searchResult,
}: SuiteCalendarPanelProps) {
  const showTwoMonths = useMediaQuery("(min-width: 768px)");

  const {
    bookedDateObjects,
    searchedOpenDates,
    searchedConflictDates,
    checkOutDateObject,
  } = useMemo(() => {
    const bookedObjs = bookedDates.map((date) => parseISO(date));

    if (!searchResult) {
      return {
        bookedDateObjects: bookedObjs,
        searchedOpenDates: [] as Date[],
        searchedConflictDates: [] as Date[],
        checkOutDateObject: undefined,
      };
    }

    const bookedSet = new Set(bookedDates);
    const open: Date[] = [];
    const conflict: Date[] = [];

    for (const night of getRequestedNights(
      searchResult.query.checkIn,
      searchResult.query.checkOut
    )) {
      if (bookedSet.has(night)) {
        conflict.push(parseISO(night));
      } else {
        open.push(parseISO(night));
      }
    }

    return {
      bookedDateObjects: bookedObjs,
      searchedOpenDates: open,
      searchedConflictDates: conflict,
      checkOutDateObject: parseISO(searchResult.query.checkOut),
    };
  }, [bookedDates, searchResult]);

  return (
    <div className="flex flex-col justify-between rounded-xl border border-(--border-hairline) bg-(--bg-canvas) p-4 sm:p-5 lg:col-span-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-(--border-hairline) pb-3.5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-(--accent-botanical)">
            Live Availability Calendar
          </p>
          <h3 className="mt-0.5 text-lg font-medium text-(--text-primary)">
            {suiteInfo.name}
          </h3>
        </div>

        <SuiteSyncBadge
          syncStatus={syncStatus}
          sources={sources}
          lastSyncedAt={lastSyncedAt}
        />
      </div>

      <div className="my-4 flex justify-center overflow-x-auto">
        <Calendar
          today={today}
          defaultMonth={defaultMonth}
          numberOfMonths={showTwoMonths ? 2 : 1}
          disabled={{ before: today }}
          modifiers={{
            booked: bookedDateObjects,
            searchedOpen: searchedOpenDates,
            searchedConflict: searchedConflictDates,
            ...(checkOutDateObject ? { checkOutDay: [checkOutDateObject] } : {}),
          }}
          modifiersClassNames={{
            booked:
              "bg-(--calendar-booked-bg) text-(--text-muted) line-through decoration-(--text-muted)/70 rounded-md opacity-85",
            searchedOpen:
              "!bg-(--accent-tint) !text-(--text-primary) font-semibold ring-1 ring-inset ring-(--accent-hover) rounded-md",
            searchedConflict:
              "!bg-(--status-danger-bg) !text-(--status-danger-text) font-semibold line-through ring-1 ring-inset ring-(--status-danger-border) rounded-md",
            checkOutDay:
              "ring-1 ring-dashed ring-(--accent-botanical) rounded-md",
          }}
          className="p-0"
        />
      </div>

      <CalendarLegend showSearchLegend={searchResult !== null} />
    </div>
  );
}
