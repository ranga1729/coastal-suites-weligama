"use client";

import { useState } from "react";
import AvailabilityCombinationList from "./availability-combination-list";
import AvailabilityStatusBanner from "./availability-status-banner";
import AvailabilitySummaryEmpty from "./availability-summary-empty";
import AvailabilitySummaryFooter from "./availability-summary-footer";
import AvailabilitySummaryHeader from "./availability-summary-header";
import AvailabilityUnavailableJumps from "./availability-unavailable-jumps";
import type { AvailabilitySummaryPanelProps } from "@/types/availability";

export default function AvailabilitySummaryPanel({
  searchResult,
  onInspectSuite,
}: AvailabilitySummaryPanelProps) {
  const [selectedCombinationId, setSelectedCombinationId] = useState<
    string | null
  >(null);

  if (!searchResult) {
    return <AvailabilitySummaryEmpty />;
  }

  const selectedCombination =
    searchResult.combinations.find(
      (combination) => combination.id === selectedCombinationId
    ) ??
    searchResult.combinations[0] ??
    null;

  return (
    <section
      id="availability-summary"
      aria-label="Availability search summary"
      className="rounded-2xl border border-(--border-hairline) bg-(--bg-surface) p-6 shadow-xs sm:p-8"
    >
      <AvailabilitySummaryHeader searchResult={searchResult} />

      <AvailabilityStatusBanner searchResult={searchResult} />

      <AvailabilityCombinationList
        searchResult={searchResult}
        selectedCombinationId={selectedCombination?.id ?? null}
        onSelectCombination={setSelectedCombinationId}
        onInspectSuite={onInspectSuite}
      />

      {searchResult.status === "unavailable" && (
        <AvailabilityUnavailableJumps
          searchResult={searchResult}
          onInspectSuite={onInspectSuite}
        />
      )}

      <AvailabilitySummaryFooter
        searchResult={searchResult}
        selectedCombination={selectedCombination}
      />
    </section>
  );
}
