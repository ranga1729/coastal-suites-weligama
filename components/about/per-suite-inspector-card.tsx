import { VillaSuite } from "@/types/types";
import CancellationPolicyNote from "./suite-cancellation-policy";
import SuiteCoreSpecsRow from "./suite-core-specs-row";
import SuiteGeneralInfo from "./suite-general-info";
import SuiteHighlights from "./suite-highlights";
import SuiteSelector from "./suite-selector";

type SuiteId = VillaSuite["id"];

interface Props {
  handleSelectSuite: (suiteId: SuiteId) => void;
  activeSuite: VillaSuite;
}

export default function PerSuiteInspectorCard({ activeSuite, handleSelectSuite }: Props) {
    return (
      <div>
        {/* Suite Selector Pills for Quick Switching */}
        <SuiteSelector 
          activeSuiteId={activeSuite.id}
          handleSelectSuite={handleSelectSuite} 
        />

        <SuiteGeneralInfo
          levelPosition={activeSuite.levelPosition}
          level={activeSuite.level}
          name={activeSuite.name}
          sizeSqm={activeSuite.sizeSqm}
        />

        {/* Core Specs Row */}
        <SuiteCoreSpecsRow
          beds={activeSuite.beds}
          bathrooms={activeSuite.bathrooms}
        />

        {/* Amenity Chips */}
        <SuiteHighlights highlights={activeSuite.highlights} />

        <CancellationPolicyNote policy={activeSuite.cancellationPolicy} />
      </div>
    )
}