import { VILLA_SUITES } from "@/data/data";
import { VillaSuite } from "@/types/types";

type SuiteId = VillaSuite["id"];

interface Props {
  activeSuiteId: (typeof VILLA_SUITES)[number]["id"];
  handleSelectSuite: (suiteId: SuiteId) => void;
}

export default function SuiteSelector({
  activeSuiteId,
  handleSelectSuite,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {VILLA_SUITES.map((suite) => {
        const active = activeSuiteId === suite.id;
        return (
          <button
            key={suite.id}
            type="button"
            aria-pressed={active}
            onClick={() => handleSelectSuite(suite.id)}
            className={`min-h-11 cursor-pointer rounded-full px-3.5 py-2 font-mono text-xs transition-colors ${
              active
                ? "bg-(--text-primary) text-(--bg-canvas)"
                : "border border-(--border-hairline) bg-(--bg-surface) text-(--text-secondary) hover:border-(--text-primary) hover:text-(--text-primary)"
            }`}
          >
            {suite.code}
          </button>
        );
      })}
    </div>
  );
}
