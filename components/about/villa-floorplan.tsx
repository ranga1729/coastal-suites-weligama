"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { VILLA_SUITES } from "@/data/data";
import { VillaSuite } from "@/types/types";
import { cn } from "@/lib/utils";
import SuiteInspectorCard from "./suite-inspector-card";
import AboutSectionHeader from "./about-section-header";
import FloorPlanBlueprint from "./floor-plan-blueprint";

type SuiteId = VillaSuite["id"];

export default function VillaFloorplan() {
  // Default to Suite 02 (the 22 sqm center suite) so the inspector is populated on load
  const [activeSuiteId, setActiveSuiteId] = useState<SuiteId>("room-2");
  const [fullVillaMode, setFullVillaMode] = useState(false);
  const [showPlan, setShowPlan] = useState(false);

  const activeSuite =
    VILLA_SUITES.find((suite) => suite.id === activeSuiteId) ?? VILLA_SUITES[1];

  const isHighlighted = (id: SuiteId) => fullVillaMode || activeSuiteId === id;

  const handleSelectSuite = (id: SuiteId) => {
    setFullVillaMode(false);
    setActiveSuiteId(id);
  };

  const suite01Active = isHighlighted("room-1");
  const suite02Active = isHighlighted("room-2");
  const suite03Active = isHighlighted("room-3");

  return (
    <div className="rounded-2xl border border-(--border-hairline) bg-(--bg-surface) p-4 sm:p-6 md:p-8">
      {/* Top Control Header */}
      <AboutSectionHeader
        fullVillaMode={fullVillaMode}
        setFullVillaMode={setFullVillaMode}
      />

      {/* Main Blueprint + Live Inspector Grid */}
      <div className="mt-5 grid grid-cols-1 gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
        {/* Mobile-first: inspector first for quick suite comparison; blueprint left on desktop */}
        <div className="order-1 lg:order-2 lg:col-span-5">
          <SuiteInspectorCard
            handleSelectSuite={handleSelectSuite}
            activeSuite={activeSuite}
            fullVillaMode={fullVillaMode}
          />
        </div>

        <div className="order-2 lg:order-1 lg:col-span-7">
          <button
            type="button"
            aria-expanded={showPlan}
            aria-controls="villa-architectural-plan"
            onClick={() => setShowPlan((v) => !v)}
            className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-(--border-hairline) bg-(--bg-canvas) px-4 py-3 text-left text-sm font-medium text-(--text-primary) transition-colors hover:border-(--accent-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) lg:hidden"
          >
            <span>
              {showPlan ? "Hide architectural plan" : "View architectural plan"}
            </span>
            <ChevronDown
              className={cn(
                "size-4 shrink-0 text-(--text-muted) transition-transform duration-200",
                showPlan && "rotate-180",
              )}
              aria-hidden="true"
            />
          </button>

          <div
            id="villa-architectural-plan"
            className={cn(
              "mt-3 lg:mt-0 lg:block",
              showPlan ? "block" : "hidden",
            )}
          >
            <FloorPlanBlueprint
              suite01Active={suite01Active}
              suite02Active={suite02Active}
              suite03Active={suite03Active}
              handleSelectSuite={handleSelectSuite}
              isHighlighted={isHighlighted}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
