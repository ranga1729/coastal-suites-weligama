import { DoorOpen, UtensilsCrossed } from "lucide-react";
import SuiteMatchBanner from "./suite-match-banner";
import SuiteSpecsGrid from "./suite-specs-grid";
import { getEntranceNote, getKitchenNote } from "@/lib/availability-meta";
import type { SuiteDetailsPanelProps } from "@/types/availability";

export default function SuiteDetailsPanel({
  suiteInfo,
  evaluation,
}: SuiteDetailsPanelProps) {
  return (
    <div className="flex border border-red-500 flex-col justify-between rounded-xl border border-(--border-hairline) bg-(--bg-canvas) p-5 sm:p-6 lg:col-span-5">
      <div>
        {evaluation && (
          <SuiteMatchBanner suiteInfo={suiteInfo} evaluation={evaluation} />
        )}

        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-(--accent-botanical)">
              {suiteInfo.code} · {suiteInfo.levelPosition}
            </p>
            <h4 className="mt-1 text-2xl font-medium text-(--text-primary)">
              {suiteInfo.name}
            </h4>
          </div>
          <span className="shrink-0 rounded-lg bg-(--accent-tint) px-3 py-1 font-mono text-sm font-semibold text-(--text-primary)">
            {suiteInfo.sizeSqm} sqm
          </span>
        </div>

        <SuiteSpecsGrid suiteInfo={suiteInfo} />

        <div className="mt-4 space-y-2.5 rounded-xl border border-(--border-hairline) bg-(--bg-surface) p-3.5 text-xs">
          <div className="flex items-start gap-2.5">
            <UtensilsCrossed className="mt-0.5 size-3.5 shrink-0 text-(--accent-botanical)" />
            <p className="font-medium text-(--text-primary)">
              {getKitchenNote(suiteInfo)}
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <DoorOpen className="mt-0.5 size-3.5 shrink-0 text-(--accent-botanical)" />
            <p className="text-(--text-secondary)">
              {getEntranceNote(suiteInfo)}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-(--text-muted)">
            Suite Amenities
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {suiteInfo.highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-(--border-hairline) bg-(--bg-surface) px-3 py-1 text-xs text-(--text-secondary)"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-(--border-hairline) pt-3.5 text-xs text-(--text-secondary)">
        <p className="font-medium text-(--text-primary)">
          Occupancy: up to {suiteInfo.guests} guests
        </p>
        {suiteInfo.cancellationPolicy?.description && (
          <p className="mt-1 text-[11px] text-(--text-muted)">
            {suiteInfo.cancellationPolicy.description}
          </p>
        )}
      </div>
    </div>
  );
}
