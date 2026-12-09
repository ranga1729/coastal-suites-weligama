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
  label = "Highlights:",
}: Props) {
  if (highlights.length === 0) {
    return null;
  }

  return (
    <div
      className={`rounded-lg border border-[#E6DFD1] bg-white p-3 text-xs ${className}`}
    >
      <div className="flex flex-wrap gap-1.5 items-center">
        <p className="font-semibold text-[#181715]">{label}</p>
        {highlights.map((item) => (
          <HighlightPill key={item} text={item} />
        ))}
      </div>
    </div>
  );
}