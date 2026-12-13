"use client";

import { parseISO } from "date-fns";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SuiteCalendarPanel from "./suite-calendar-panel";
import SuiteDetailsPanel from "./suite-details-panel";
import { getVillaSuite, SUITE_SHORT_LABELS } from "@/lib/availability-meta";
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

  return (
    <Tabs
      value={activeSuiteId}
      onValueChange={(value) => onActiveSuiteChange(value as SuiteId)}
      className="w-full"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <TabsList
          aria-label="Suite availability calendars"
          className="h-auto w-full justify-start gap-1.5 rounded-2xl border border-(--border-hairline) bg-(--bg-subtle) p-1.5 sm:w-auto"
        >
          {SUITE_IDS.map((suiteId) => {
            const evaluation = searchResult?.suiteEvaluations[suiteId];

            return (
              <TabsTrigger
                key={suiteId}
                value={suiteId}
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-(--text-secondary) transition-all data-active:bg-(--bg-surface) data-active:text-(--text-primary) data-active:shadow-xs sm:flex-initial"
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

        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-(--text-muted)">
          Synced with Airbnb &amp; Booking.com
        </p>
      </div>

      {SUITE_IDS.map((suiteId) => {
        const suiteAvailability = availabilityMap[suiteId];
        const suiteInfo = getVillaSuite(suiteId);
        const evaluation = searchResult?.suiteEvaluations[suiteId] ?? null;

        return (
          <TabsContent
            key={suiteId}
            value={suiteId}
            className="mt-4 focus-visible:outline-none"
          >
            <div className="grid grid-cols-1 gap-8 rounded-2xl border border-(--border-hairline) bg-(--bg-surface) p-5 sm:p-7 lg:grid-cols-12 lg:items-start">
              <SuiteCalendarPanel
                suiteInfo={suiteInfo}
                bookedDates={suiteAvailability.bookedDates}
                syncStatus={suiteAvailability.syncStatus}
                sources={suiteAvailability.sources}
                lastSyncedAt={suiteAvailability.lastSyncedAt}
                today={today}
                defaultMonth={defaultMonth}
                searchResult={searchResult}
              />
              <SuiteDetailsPanel suiteInfo={suiteInfo} evaluation={evaluation} />
            </div>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
