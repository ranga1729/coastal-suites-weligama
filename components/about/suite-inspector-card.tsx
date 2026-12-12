import { VillaSuite } from "@/types/types";
import PerSuiteInspectorCard from "./per-suite-inspector-card";
import SuiteSelectorCardBottom from "./suite-selector-card-bottom";
import FullVillaInspectorCard from "./full-villa-inspector-card";

type SuiteId = VillaSuite["id"];

interface Props {
  handleSelectSuite: (suiteId: SuiteId) => void;
  activeSuite: VillaSuite;
  fullVillaMode: boolean;
}

export default function SuiteInspectorCard({
  handleSelectSuite,
  activeSuite,
  fullVillaMode,
}: Props) {
  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-(--border-hairline) bg-(--bg-canvas) p-4 sm:p-6">
      <div>
        {fullVillaMode ? (
          <FullVillaInspectorCard />
        ) : (
          <PerSuiteInspectorCard
            handleSelectSuite={handleSelectSuite}
            activeSuite={activeSuite}
          />
        )}
      </div>

      {/* Bottom CTA */}
      <SuiteSelectorCardBottom />
    </div>
  );
}
