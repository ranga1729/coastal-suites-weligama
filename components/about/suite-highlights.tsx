import { VillaSuite } from "@/types/types";
import HighlightPill from "./highlight-pill";

interface Props {
  highlights: VillaSuite["highlights"];
  className?: string;
  label?: string;
}

export default function SuiteHighlights({
  highlights,
  className = "mt-4",
  label = "Highlights",
}: Props) {
  if (highlights.length === 0) {
    return null;
  }

  return (
    <div
      className={`rounded-lg border border-(--border-hairline) bg-(--bg-surface) p-3 text-xs ${className}`}
    >
      <p className="font-semibold text-(--text-primary)">{label}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {highlights.map((item) => (
          <HighlightPill key={item} text={item} />
        ))}
      </div>
    </div>
  );
}
