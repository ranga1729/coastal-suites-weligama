import {
  BedDouble,
  Check,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { SUITE_SHORT_LABELS } from "@/lib/availability-meta";
import type { AvailabilityCombinationCardProps } from "@/types/availability";

export default function AvailabilityCombinationCard({
  combination,
  isSelected,
  onSelect,
  onInspectSuite,
}: AvailabilityCombinationCardProps) {
  return (
    <div
      className={`rounded-2xl border p-5 transition-all ${
        isSelected
          ? "border-(--accent-hover) bg-(--accent-tint)/55 ring-1 ring-(--accent-hover)"
          : "border-(--border-hairline) bg-(--bg-canvas) hover:border-(--text-primary)/40"
      }`}
    >
      <button
        type="button"
        aria-pressed={isSelected}
        onClick={onSelect}
        className="block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-semibold text-(--text-primary)">
                {combination.label}
              </span>
              {combination.isFullVillaBuyout && (
                <span className="inline-flex items-center gap-1 rounded-full bg-(--text-primary) px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase text-(--bg-canvas)">
                  <Sparkles className="size-2.5 text-(--accent-primary)" />
                  Whole Villa
                </span>
              )}
            </div>

            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-(--text-secondary)">
              <BedDouble className="size-3.5 text-(--accent-botanical)" />
              <span>
                Accommodates up to{" "}
                <strong className="font-medium text-(--text-primary)">
                  {combination.maxGuests} guests
                </strong>
              </span>
            </p>

            <p className="mt-1 flex items-center gap-1.5 text-xs text-(--text-secondary)">
              <UtensilsCrossed className="size-3.5 text-(--accent-botanical)" />
              <span>{combination.kitchenSummary}</span>
            </p>
          </div>

          <span
            className={`flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
              isSelected
                ? "border-(--text-primary) bg-(--text-primary) text-(--bg-canvas)"
                : "border-(--border-strong) bg-(--bg-surface)"
            }`}
          >
            {isSelected && <Check className="size-3.5" />}
          </span>
        </div>
      </button>

      {/* Quick Tab Jump Pills for Each Suite in the Combination */}
      {/* <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-(--border-hairline) pt-3">
        {combination.suiteIds.map((suiteId) => (
          <button
            key={suiteId}
            type="button"
            onClick={() => onInspectSuite(suiteId)}
            className="cursor-pointer rounded-full border border-(--border-hairline) bg-(--bg-surface) px-3 py-1 font-mono text-[11px] font-medium text-(--text-primary) transition-colors hover:border-(--accent-botanical) hover:text-(--accent-botanical)"
          >
            Inspect {SUITE_SHORT_LABELS[suiteId]} ↑
          </button>
        ))}
      </div> */}
    </div>
  );
}
