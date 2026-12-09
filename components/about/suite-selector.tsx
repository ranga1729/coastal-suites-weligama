import { VILLA_SUITES } from "@/data/data";
import { VillaSuite } from "@/types/types";

type SuiteId = VillaSuite["id"];

interface Props {
  activeSuiteId: typeof VILLA_SUITES[number]["id"];
  handleSelectSuite: (suiteId: SuiteId) => void;
}

export default function SuiteSelector({ activeSuiteId, handleSelectSuite }: Props) {
  return (
    <div className="flex items-center gap-2">
      {VILLA_SUITES.map((suite) => (
        <button
          key={suite.id}
          type="button"
          onClick={() => handleSelectSuite(suite.id)}
          className={`cursor-pointer rounded-full px-3 py-1 font-mono text-xs transition-colors ${
              activeSuiteId === suite.id
              ? "bg-[#181715] text-[#FCFBF7]"
              : "border border-[#E6DFD1] bg-white text-[#57534A] hover:border-[#181715]"
          }`}
          >
          {suite.code}
        </button>
      ))}
    </div>
  )
}