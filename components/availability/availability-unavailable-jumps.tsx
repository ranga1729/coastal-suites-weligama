import { SUITE_SHORT_LABELS } from "@/lib/availability-meta";
import { SUITE_IDS, type AvailabilityUnavailableJumpsProps } from "@/types/availability";

export default function AvailabilityUnavailableJumps({
  searchResult,
  onInspectSuite,
}: AvailabilityUnavailableJumpsProps) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <span className="text-xs text-(--text-secondary)">
        Jump to suite calendar:
      </span>
      {SUITE_IDS.map((suiteId) => (
        <button
          key={suiteId}
          type="button"
          onClick={() => onInspectSuite(suiteId)}
          className="cursor-pointer rounded-full border border-(--border-hairline) bg-(--bg-canvas) px-3.5 py-1.5 text-xs font-medium text-(--text-primary) transition-colors hover:border-(--text-primary)"
        >
          {SUITE_SHORT_LABELS[suiteId]} (
          {searchResult.suiteEvaluations[suiteId].openNightsCount}/
          {searchResult.nightsCount} nights open)
        </button>
      ))}
    </div>
  );
}
