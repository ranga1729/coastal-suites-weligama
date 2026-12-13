import type { CalendarLegendProps } from "@/types/availability";

export default function CalendarLegend({ showSearchLegend }: CalendarLegendProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--border-hairline) pt-3.5 text-xs text-(--text-secondary)">
      <div className="flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-3 rounded-xs border border-(--border-hairline) bg-(--bg-surface)" />
          Available
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-3 rounded-xs bg-(--calendar-booked-bg) ring-1 ring-(--border-hairline)" />
          Booked
        </span>
        {showSearchLegend && (
          <>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-xs bg-(--accent-tint) ring-1 ring-(--accent-hover)" />
              Open in Search
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-xs bg-(--status-danger-bg) ring-1 ring-(--status-danger-border)" />
              Conflict
            </span>
          </>
        )}
      </div>
      <span className="font-mono text-[10px] text-(--text-muted)">
        CHECK-OUT MORNINGS OPEN FOR CHECK-IN
      </span>
    </div>
  );
}
