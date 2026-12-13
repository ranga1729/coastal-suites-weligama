import AvailabilityCombinationCard from "./availability-combination-card";
import type { AvailabilityCombinationListProps } from "@/types/availability";

export default function AvailabilityCombinationList({
  searchResult,
  selectedCombinationId,
  onSelectCombination,
  onInspectSuite,
}: AvailabilityCombinationListProps) {
  if (searchResult.combinations.length === 0) {
    return null;
  }

  const selectedId =
    selectedCombinationId ?? searchResult.combinations[0]?.id ?? null;

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-(--text-secondary)">
          {searchResult.status === "partial_capacity"
            ? "Available suite option"
            : "Available room combinations — select an option"}
        </p>
        <span className="text-xs text-(--text-muted)">
          Click any suite badge to view its calendar above
        </span>
      </div>

      <div
        role="group"
        aria-label="Available suite combinations"
        className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {searchResult.combinations.map((combination) => (
          <AvailabilityCombinationCard
            key={combination.id}
            combination={combination}
            isSelected={combination.id === selectedId}
            onSelect={() => onSelectCombination(combination.id)}
            onInspectSuite={onInspectSuite}
          />
        ))}
      </div>
    </div>
  );
}
