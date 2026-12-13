"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { parseISO, startOfDay } from "date-fns";
import { GUESTS_PER_SUITE } from "@/data/data";
import AvailabilitySearchBar from "./availability-search-bar";
import AvailabilitySummaryPanel from "./availability-summary-panel";
import SuiteAvailabilityTabs from "./suite-availability-tabs";
import { evaluatePropertyAvailability } from "@/lib/availability-engine";
import {
  AvailabilityUrlParamsSchema,
  SUITE_IDS,
  SuiteIdSchema,
  type AvailabilitySearchInput,
  type AvailabilityWorkspaceProps,
  type SuiteId,
} from "@/types/availability";

export default function AvailabilityWorkspace({
  availabilityMap,
  todayIso,
}: AvailabilityWorkspaceProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const today = useMemo(() => startOfDay(parseISO(todayIso)), [todayIso]);

  // The URL is the single source of truth for the active search.
  const activeQuery = useMemo<AvailabilitySearchInput | null>(() => {
    const checkIn = searchParams.get("checkIn");
    const checkOut = searchParams.get("checkOut");
    if (!checkIn || !checkOut) return null;

    const parsed = AvailabilityUrlParamsSchema.safeParse({
      checkIn,
      checkOut,
      guests: searchParams.get("guests") ?? GUESTS_PER_SUITE,
    });

    return parsed.success ? parsed.data : null;
  }, [searchParams]);

  const activeSuiteId = useMemo<SuiteId>(() => {
    const parsed = SuiteIdSchema.safeParse(searchParams.get("suite"));
    return parsed.success ? parsed.data : SUITE_IDS[0];
  }, [searchParams]);

  const searchResult = useMemo(() => {
    if (!activeQuery) return null;
    return evaluatePropertyAvailability(availabilityMap, activeQuery);
  }, [availabilityMap, activeQuery]);

  const searchKey = activeQuery
    ? `${activeQuery.checkIn}:${activeQuery.checkOut}:${activeQuery.guests}`
    : "no-search";

  const handleSearch = useCallback(
    (query: AvailabilitySearchInput) => {
      const evaluation = evaluatePropertyAvailability(availabilityMap, query);

      // If the currently viewed suite tab is unavailable for the searched dates,
      // automatically switch to the first open suite tab.
      const nextSuiteId = evaluation.availableSuiteIds.includes(activeSuiteId)
        ? activeSuiteId
        : evaluation.availableSuiteIds[0] ?? activeSuiteId;

      const params = new URLSearchParams();
      params.set("checkIn", query.checkIn);
      params.set("checkOut", query.checkOut);
      params.set("guests", String(query.guests));
      params.set("suite", nextSuiteId);

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [availabilityMap, activeSuiteId, pathname, router]
  );

  const handleClear = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const handleSuiteChange = useCallback(
    (suiteId: SuiteId) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("suite", suiteId);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const handleInspectSuite = useCallback(
    (suiteId: SuiteId) => {
      handleSuiteChange(suiteId);
      document
        .getElementById("suite-calendars")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [handleSuiteChange]
  );

  return (
    <div className="space-y-8 md:space-y-10">
      {/* 1. Top Search & Guest Filter Bar */}
      <AvailabilitySearchBar
        key={`search-${searchKey}`}
        initialQuery={activeQuery}
        today={today}
        onSearch={handleSearch}
        onClear={handleClear}
      />

      {/* 2. Middle Suite Tabs ("Suite 1", "Suite 2", "Suite 3") + Calendars + Suite Details */}
      <div id="suite-calendars" className="scroll-mt-24">
        <SuiteAvailabilityTabs
          availabilityMap={availabilityMap}
          activeSuiteId={activeSuiteId}
          today={today}
          onActiveSuiteChange={handleSuiteChange}
          searchResult={searchResult}
        />
      </div>

      {/* 3. Bottom Search Summary & Multi-Room Combination Selector */}
      <AvailabilitySummaryPanel
        key={`summary-${searchKey}`}
        searchResult={searchResult}
        onInspectSuite={handleInspectSuite}
      />
    </div>
  );
}
