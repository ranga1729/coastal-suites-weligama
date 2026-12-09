"use client";

import { useState } from "react";
import { VILLA_SUITES } from "@/data/data";
import { VillaSuite } from "@/types/types";
import SuiteInspectorCard from "./suite-inspector-card";
import AboutSectionHeader from "./about-section-header";
import FloorPlanBlueprint from "./floor-plan-blueprint";

type SuiteId = VillaSuite["id"];

export default function VillaFloorplan() {
  // Default to Suite 02 (the 22 sqm center suite) so the inspector is populated on load
  const [activeSuiteId, setActiveSuiteId] = useState<SuiteId>("room-2");
  const [fullVillaMode, setFullVillaMode] = useState(false);

  const activeSuite = VILLA_SUITES.find((suite) => suite.id === activeSuiteId) ?? VILLA_SUITES[1];

  const isHighlighted = (id: SuiteId) =>
    fullVillaMode || activeSuiteId === id;

  const handleSelectSuite = (id: SuiteId) => {
    setFullVillaMode(false);
    setActiveSuiteId(id);
  };

  const suite01Active = isHighlighted("room-1");
  const suite02Active = isHighlighted("room-2");
  const suite03Active = isHighlighted("room-3");

  return (
    <div className="rounded-2xl border border-[#E6DFD1] bg-white p-6 md:p-8">
      {/* Top Control Header */}
      <AboutSectionHeader fullVillaMode={fullVillaMode} setFullVillaMode={setFullVillaMode} />

      {/* Main Blueprint + Live Inspector Grid */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left 7 Cols: Accurate 2.5D Interactive SVG Blueprint */}
        <FloorPlanBlueprint 
          suite01Active={suite01Active} 
          suite02Active={suite02Active} 
          suite03Active={suite03Active} 
          handleSelectSuite={handleSelectSuite} 
          isHighlighted={isHighlighted} 
        />

        {/* Right 5 Cols: Live Suite Inspector Card */}
        <SuiteInspectorCard 
          handleSelectSuite={handleSelectSuite} 
          activeSuite={activeSuite} 
          fullVillaMode={false} 
        />
      </div>
    </div>
  );
}