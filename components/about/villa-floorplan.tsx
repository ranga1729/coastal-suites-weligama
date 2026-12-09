"use client";

import { useState } from "react";
import Link from "next/link";
import { VILLA_SUITES } from "@/data/data";
import { VillaSuite } from "@/types/types";
import HighlightPill from "./highlight-pill";
import SuiteRoomGroup from "./suite-room-group";
import Legend from "./legend";
import SuiteInspectorCardFullVilla from "./full-villa-inspector-card";
import SuiteSelector from "./suite-selector";
import SuiteGeneralInfo from "./suite-general-info";
import SuiteCoreSpecsRow from "./suite-core-specs-row";
import SuiteHighlights from "./suite-highlights";
import CancellationPolicyNote from "./suite-cancellation-policy";
import SuiteSelectorCardBottom from "./suite-selector-card-bottom";
import PerSuiteInspectorCard from "./per-suite-inspector-card";
import SuiteInspectorCard from "./suite-inspector-card";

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
      <div className="flex flex-col gap-4 border-b border-[#E6DFD1] pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EBF1EE] px-3 py-1 font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-[#3E6359]">
            Interactive Architectural Plan
          </span>
          <h3 className="mt-2.5 text-2xl font-medium tracking-tight text-[#181715]">
            Three Independent Suites, Zero Shared Hallways
          </h3>
          <p className="mt-1 text-sm text-[#57534A]">
            Hover or tap any suite on the villa plan to inspect interior layout,
            private entrances, and shared garden access.
          </p>
        </div>

        {/* Mode Toggle: Individual Suite vs. Full 3-Suite Villa Buyout */}
        <div
          role="group"
          aria-label="Floor plan view mode"
          className="inline-flex self-start rounded-full border border-[#E6DFD1] bg-[#FCFBF7] p-1"
        >
          <button
            type="button"
            onClick={() => setFullVillaMode(false)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              !fullVillaMode
                ? "bg-[#F2B84B] text-[#181715]"
                : "text-[#57534A] hover:text-[#181715]"
            }`}
          >
            Individual Suites
          </button>
          <button
            type="button"
            onClick={() => setFullVillaMode(true)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              fullVillaMode
                ? "bg-[#F2B84B] text-[#181715]"
                : "text-[#57534A] hover:text-[#181715]"
            }`}
          >
            Full Villa (All 3 Suites)
          </button>
        </div>
      </div>

      {/* Main Blueprint + Live Inspector Grid */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left 7 Cols: Accurate 2.5D Interactive SVG Blueprint */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[#E6DFD1] bg-[#FCFBF7] p-3 md:p-4">
          <svg
            viewBox="0 0 820 482"
            className="w-full h-auto select-none overflow-visible"
            role="img"
            aria-label="Interactive architectural floor plan of Coastal Suites Weligama showing three private suites with front entrance doors, rear door windows opening to a shared tropical garden, and two outdoor mini-kitchens"
          >
            <defs>
              {/* Subtle architectural grid pattern */}
              <pattern
                id="villa-grid"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#E6DFD1"
                  strokeWidth="0.6"
                  strokeOpacity="0.65"
                />
              </pattern>

              {/* Soft drop shadow for lifted 2.5D rooms */}
              <filter
                id="room-lift-shadow"
                x="-10%"
                y="-10%"
                width="120%"
                height="130%"
              >
                <feDropShadow
                  dx="0"
                  dy="8"
                  stdDeviation="6"
                  floodColor="#181715"
                  floodOpacity="0.10"
                />
              </filter>
            </defs>

            {/* Outer Property Boundary & Grid */}
            <rect
              x="10"
              y="10"
              width="800"
              height="462"
              rx="16"
              fill="#F4EFE4"
              stroke="#E6DFD1"
              strokeWidth="1.5"
            />
            <rect
              x="10"
              y="10"
              width="800"
              height="462"
              rx="16"
              fill="url(#villa-grid)"
            />

            {/* ================= TOP: SHARED GARDEN SPACE & OUTDOOR MINI-KITCHENS ================= */}
            <g>
              <rect
                x="36"
                y="24"
                width="748"
                height="94"
                rx="14"
                fill="#EBF1EE"
                stroke="#3E6359"
                strokeWidth="1.1"
                strokeDasharray="4 4"
              />

              {/* Left Outdoor Mini-Kitchen (Behind Suite 01) */}
              <g
                onClick={() => handleSelectSuite("room-1")}
                className="cursor-pointer"
              >
                <rect
                  x="46"
                  y="33"
                  width="74"
                  height="76"
                  rx="8"
                  fill={suite01Active ? "#FDF4DC" : "#FFFFFF"}
                  stroke={suite01Active ? "#D99B26" : "#3E6359"}
                  strokeWidth={suite01Active ? 1.8 : 1}
                />
                {/* Two Burner Rings + Prep Sink Line Art */}
                <circle
                  cx="67"
                  cy="51"
                  r="5.5"
                  fill="none"
                  stroke="#3E6359"
                  strokeWidth="1"
                />
                <circle
                  cx="84"
                  cy="51"
                  r="5.5"
                  fill="none"
                  stroke="#3E6359"
                  strokeWidth="1"
                />
                <rect
                  x="95"
                  y="45"
                  width="14"
                  height="12"
                  rx="2"
                  fill="none"
                  stroke="#3E6359"
                  strokeWidth="0.9"
                />
                <text
                  x="83"
                  y="75"
                  textAnchor="middle"
                  fill="#181715"
                  fontSize="7.2"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  OUTDOOR
                </text>
                <text
                  x="83"
                  y="85"
                  textAnchor="middle"
                  fill="#3E6359"
                  fontSize="6.8"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  MINI-KITCHEN
                </text>
                <text
                  x="83"
                  y="98"
                  textAnchor="middle"
                  fill="#8A8377"
                  fontSize="6.5"
                  fontFamily="monospace"
                >
                  SUITE 01
                </text>
              </g>

              {/* Right Outdoor Mini-Kitchen (Behind Suite 03) */}
              <g
                onClick={() => handleSelectSuite("room-3")}
                className="cursor-pointer"
              >
                <rect
                  x="700"
                  y="33"
                  width="74"
                  height="76"
                  rx="8"
                  fill={suite03Active ? "#FDF4DC" : "#FFFFFF"}
                  stroke={suite03Active ? "#D99B26" : "#3E6359"}
                  strokeWidth={suite03Active ? 1.8 : 1}
                />
                {/* Prep Sink + Two Burner Rings Line Art */}
                <rect
                  x="711"
                  y="45"
                  width="14"
                  height="12"
                  rx="2"
                  fill="none"
                  stroke="#3E6359"
                  strokeWidth="0.9"
                />
                <circle
                  cx="736"
                  cy="51"
                  r="5.5"
                  fill="none"
                  stroke="#3E6359"
                  strokeWidth="1"
                />
                <circle
                  cx="753"
                  cy="51"
                  r="5.5"
                  fill="none"
                  stroke="#3E6359"
                  strokeWidth="1"
                />
                <text
                  x="737"
                  y="75"
                  textAnchor="middle"
                  fill="#181715"
                  fontSize="7.2"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  OUTDOOR
                </text>
                <text
                  x="737"
                  y="85"
                  textAnchor="middle"
                  fill="#3E6359"
                  fontSize="6.8"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  MINI-KITCHEN
                </text>
                <text
                  x="737"
                  y="98"
                  textAnchor="middle"
                  fill="#8A8377"
                  fontSize="6.5"
                  fontFamily="monospace"
                >
                  SUITE 03
                </text>
              </g>

              {/* Tropical Foliage Clusters */}
              <circle cx="154" cy="54" r="14" fill="#3E6359" fillOpacity="0.14" />
              <circle cx="168" cy="62" r="9" fill="#3E6359" fillOpacity="0.22" />
              <circle cx="666" cy="54" r="14" fill="#3E6359" fillOpacity="0.14" />
              <circle cx="652" cy="62" r="9" fill="#3E6359" fillOpacity="0.22" />

              {/* Center Garden Title */}
              <text
                x="410"
                y="65"
                textAnchor="middle"
                fill="#3E6359"
                fontSize="11.5"
                fontFamily="monospace"
                fontWeight="700"
                letterSpacing="1.8"
              >
                SHARED GARDEN SPACE
              </text>
              <text
                x="410"
                y="82"
                textAnchor="middle"
                fill="#57534A"
                fontSize="9.5"
              >
                Direct rear access via each suite&apos;s Door Window · Outdoor dining &amp; greenery
              </text>
            </g>

            {/* Stationary 2.5D Foundation Slabs (Creates depth when rooms lift) */}
            <rect x="36" y="145" width="238" height="226" rx="10" fill="#E6DFD1" />
            <rect x="284" y="145" width="252" height="226" rx="10" fill="#E6DFD1" />
            <rect x="546" y="145" width="238" height="226" rx="10" fill="#E6DFD1" />

            {/* ================= SUITE 01 (WEST WING - RIGHT EN-SUITE) ================= */}
            <SuiteRoomGroup
              id="suite-01"
              variant="standard"
              active={suite01Active}
              onSelect={() => handleSelectSuite("room-1")}
              x={36}
              y={138}
              width={238}
              height={226}
              code="SUITE 01"
              subtitle="25 SQM"
            />

            {/* ================= SUITE 02 (CENTER 22 SQM - MIRRORED LEFT EN-SUITE) ================= */}
            <SuiteRoomGroup
              id="suite-02"
              variant="mirrored"
              active={suite02Active}
              onSelect={() => handleSelectSuite("room-2")}
              x={284}
              y={138}
              width={252}
              height={226}
              code="SUITE 02"
              subtitle="22 SQM"
            />

            {/* ================= SUITE 03 (EAST WING - RIGHT EN-SUITE) ================= */}
            <SuiteRoomGroup
              id="suite-03"
              variant="standard"
              active={suite03Active}
              onSelect={() => handleSelectSuite("room-3")}
              x={546}
              y={138}
              width={238}
              height={226}
              code="SUITE 03"
              subtitle="20 SQM"
            />

            {/* Solid Acoustic Dividing Walls (Zero Interconnecting Doors) */}
            <g>
              <rect x="275" y="136" width="6" height="230" rx="2" fill="#181715" />
              <rect x="539" y="136" width="6" height="230" rx="2" fill="#181715" />
            </g>

            {/* ================= FRONT PRIVATE ENTRANCE DOORS (BOTTOM) ================= */}
            <g>
              {[
                { centerX: 70, label: "ENTRANCE 01", suiteId: "room-1" as SuiteId },
                { centerX: 376, label: "ENTRANCE 02", suiteId: "room-2" as SuiteId },
                { centerX: 580, label: "ENTRANCE 03", suiteId: "room-3" as SuiteId },
              ].map((entry) => {
                const active = isHighlighted(entry.suiteId);
                return (
                  <g
                    key={entry.label}
                    onClick={() => handleSelectSuite(entry.suiteId)}
                    className="cursor-pointer"
                  >
                    <line
                      x1={entry.centerX}
                      y1="395"
                      x2={entry.centerX}
                      y2="373"
                      stroke={active ? "#D99B26" : "#3E6359"}
                      strokeWidth="1.8"
                    />
                    <polygon
                      points={`${entry.centerX},367 ${entry.centerX - 4.5},375 ${entry.centerX + 4.5},375`}
                      fill={active ? "#D99B26" : "#3E6359"}
                    />
                    <rect
                      x={entry.centerX - 42}
                      y="395"
                      width="84"
                      height="18"
                      rx="9"
                      fill={active ? "#FDF4DC" : "#FFFFFF"}
                      stroke={active ? "#D99B26" : "#3E6359"}
                      strokeWidth="0.9"
                    />
                    <text
                      x={entry.centerX}
                      y="407"
                      textAnchor="middle"
                      fill="#181715"
                      fontSize="7.8"
                      fontFamily="monospace"
                      fontWeight="600"
                    >
                      {entry.label}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* ================= BEACH PROXIMITY COMPASS BAR ================= */}
            <g transform="translate(36, 424)">
              <rect
                x="0"
                y="0"
                width="748"
                height="36"
                rx="18"
                fill="#FFFFFF"
                stroke="#E6DFD1"
                strokeWidth="1.2"
              />
              <circle cx="22" cy="18" r="10.5" fill="#FDF4DC" />
              <text
                x="22"
                y="22"
                textAnchor="middle"
                fill="#181715"
                fontSize="11.5"
                fontWeight="700"
              >
                ←
              </text>
              <text
                x="42"
                y="22"
                fill="#181715"
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight="600"
              >
                500M FLAT WALK (~6 MIN) TO WELIGAMA BEACH &amp; SURF BREAK
              </text>
              <text
                x="730"
                y="22"
                textAnchor="end"
                fill="#8A8377"
                fontSize="9.5"
                fontFamily="monospace"
              >
                TOWN &amp; CAFES →
              </text>
            </g>
          </svg>

          {/* Compact Legend Bar under SVG */}
          <Legend />
        </div>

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