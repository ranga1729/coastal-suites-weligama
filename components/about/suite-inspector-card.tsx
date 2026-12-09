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

export default function SuiteInspectorCard({ handleSelectSuite, activeSuite, fullVillaMode }: Props) {
    return (
      <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#E6DFD1] bg-[#FCFBF7] p-6">
        {fullVillaMode ? (
          <FullVillaInspectorCard />
        ) : (
          <PerSuiteInspectorCard 
            handleSelectSuite={handleSelectSuite} 
            activeSuite={activeSuite} 
          />
        )}

        {/* Bottom CTA */}
        <SuiteSelectorCardBottom />
      </div>
    )
}