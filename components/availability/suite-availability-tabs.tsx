"use client";

import { parseISO } from "date-fns";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SuiteCalendarPanel from "./suite-calendar-panel";
import SuiteSyncBadge from "./suite-sync-badge";
import { SUITE_SHORT_LABELS } from "@/lib/availability-meta";
import {
  SUITE_IDS,
  type SuiteAvailabilityTabsProps,
  type SuiteId,
} from "@/types/availability";

export default function SuiteAvailabilityTabs({
  availabilityMap,
  activeSuiteId,
  today,
  searchResult,
  onActiveSuiteChange,
}: SuiteAvailabilityTabsProps) {
  const defaultMonth = searchResult
    ? parseISO(searchResult.query.checkIn)
    : today;
  const activeAvailability = availabilityMap[activeSuiteId];

  return (
    <Tabs
      value={activeSuiteId}
      onValueChange={(value) => onActiveSuiteChange(value as SuiteId)}
      className="w-full"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <TabsList
          aria-label="Suite availability calendars"
          className="h-auto w-full justify-start gap-1.5 overflow-x-auto rounded-2xl border border-(--border-hairline) bg-(--bg-subtle) p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:w-auto sm:overflow-visible"
        >
          {SUITE_IDS.map((suiteId) => {
            const evaluation = searchResult?.suiteEvaluations[suiteId];

            return (
              <TabsTrigger
                key={suiteId}
                value={suiteId}
                className="flex min-h-11 min-w-0 flex-1 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-(--text-secondary) transition-all data-active:bg-(--bg-surface) data-active:text-(--text-primary) data-active:shadow-xs sm:flex-initial"
              >
                <span>{SUITE_SHORT_LABELS[suiteId]}</span>

                {evaluation && (
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                      evaluation.isAvailable
                        ? "bg-(--accent-botanical-bg) text-(--accent-botanical)"
                        : "bg-(--status-danger-bg) text-(--status-danger-text)"
                    }`}
                  >
                    {evaluation.isAvailable
                      ? "Open"
                      : `${evaluation.openNightsCount}/${evaluation.totalNightsCount}d`}
                  </span>
                )}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <SuiteSyncBadge
          syncStatus={activeAvailability.syncStatus}
          sources={activeAvailability.sources}
          lastSyncedAt={activeAvailability.lastSyncedAt}
        />
      </div>

      {SUITE_IDS.map((suiteId) => {
        const suiteAvailability = availabilityMap[suiteId];

        return (
          <TabsContent
            key={suiteId}
            value={suiteId}
            className="mt-4 focus-visible:outline-none"
          >
            <SuiteCalendarPanel
              bookedDates={suiteAvailability.bookedDates}
              today={today}
              defaultMonth={defaultMonth}
              searchResult={searchResult}
            />
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
