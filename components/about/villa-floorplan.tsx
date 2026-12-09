"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { VILLA_SUITES } from "@/data/data";
import { VillaSuite } from "@/types/types";
import HighlightPill from "./highlight-pill";

type SuiteId = VillaSuite["id"];

export default function VillaFloorplan() {
  // Default to Suite 02 (the 22 sqm center suite) so the inspector is populated on load
  const [activeSuiteId, setActiveSuiteId] = useState<SuiteId>("room-2");
  const [fullVillaMode, setFullVillaMode] = useState(false);

  const activeSuite =
    VILLA_SUITES.find((suite) => suite.id === activeSuiteId) ?? VILLA_SUITES[1];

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
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 text-xs text-[#57534A]">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm border border-[#F2B84B] bg-[#FDF4DC]" />
                Selected Suite
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-4 rounded-xs bg-[#3E6359]" />
                Door Window / Entrance
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-1.5 rounded-xs bg-[#181715]" />
                Solid Wall
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#8A8377]">
              TAP OR HOVER ROOMS TO INSPECT
            </span>
          </div>
        </div>

        {/* Right 5 Cols: Live Suite Inspector Card */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#E6DFD1] bg-[#FCFBF7] p-6">
          {fullVillaMode ? (
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#FDF4DC] px-3 py-1 font-mono text-xs font-semibold text-[#181715]">
                  ENTIRE PROPERTY BUYOUT
                </span>
                <span className="font-mono text-xs text-[#3E6359]">
                  3 PRIVATE SUITES
                </span>
              </div>

              <h4 className="mt-4 text-2xl font-medium text-[#181715]">
                Full Villa — All 3 Suites
              </h4>
              <p className="mt-1 text-sm text-[#57534A]">
                Ideal for groups of friends or families wanting exclusive use
                of all three independent suites, the shared garden, and both
                outdoor mini-kitchens.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2.5 border-y border-[#E6DFD1] py-4 text-center">
                <div>
                  <p className="font-mono text-xs text-[#8A8377]">CAPACITY</p>
                  <p className="mt-1 text-sm font-semibold text-[#181715]">
                    Up to 6 Guests
                  </p>
                </div>
                <div className="border-x border-[#E6DFD1]">
                  <p className="font-mono text-xs text-[#8A8377]">SLEEPING</p>
                  <p className="mt-1 text-sm font-semibold text-[#181715]">
                    3 King Beds
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#8A8377]">BATHS</p>
                  <p className="mt-1 text-sm font-semibold text-[#181715]">
                    3 En-Suites
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-[#57534A]">
                <li className="flex items-start gap-2">
                  <span className="text-[#3E6359] font-bold">✓</span>
                  <span>
                    Includes{" "}
                    <strong className="text-[#181715]">
                      2 outdoor mini-kitchens in the garden
                    </strong>{" "}
                    (paired with Suites 01 &amp; 03) plus the{" "}
                    <strong className="text-[#181715]">
                      22 sqm center suite
                    </strong>{" "}
                    (Suite 02).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3E6359] font-bold">✓</span>
                  <span>
                    Each suite has a private front entrance door and a rear Door
                    Window opening to the garden.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3E6359] font-bold">✓</span>
                  <span>
                    500m flat walk to Weligama Beach surf breaks and cafes.
                  </span>
                </li>
              </ul>
            </div>
          ) : (
            <div>
              {/* Suite Selector Pills for Quick Switching */}
              <div className="flex items-center gap-2">
                {VILLA_SUITES.map((suite) => (
                  <button
                    key={suite.id}
                    type="button"
                    onClick={() => handleSelectSuite(suite.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-xs transition-colors ${
                      activeSuite.id === suite.id
                        ? "bg-[#181715] text-[#FCFBF7]"
                        : "border border-[#E6DFD1] bg-white text-[#57534A] hover:border-[#181715]"
                    }`}
                  >
                    {suite.code}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-2">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#3E6359]">
                    {activeSuite.levelPosition} · {activeSuite.level}
                  </p>
                  <h4 className="mt-1 text-2xl font-medium text-[#181715]">
                    {activeSuite.name}
                  </h4>
                </div>
                <span className="rounded-lg bg-[#FDF4DC] px-3 py-1 font-mono text-sm font-semibold text-[#181715]">
                  {activeSuite.sizeSqm + "sqm"}
                </span>
              </div>

              {/* Core Specs Row */}
              <div className="mt-4 grid grid-cols-3 gap-2 border-y border-[#E6DFD1] py-3.5 text-center">
                <div>
                  <p className="font-mono text-[11px] text-[#8A8377]">BED</p>
                  <p className="mt-0.5 text-xs font-semibold text-[#181715]">
                    {activeSuite.beds
                      .map(
                        (bed) =>
                          `${bed.quantity} ${bed.type + " Size"}${
                            bed.quantity > 1 ? " Beds" : " Bed"
                          }`
                      )
                      .join(", ")}
                  </p>
                </div>
                <div className="border-x border-[#E6DFD1]">
                  <p className="font-mono text-[11px] text-[#8A8377]">CLIMATE</p>
                  <p className="mt-0.5 text-xs font-semibold text-[#181715]">
                    Full A/C
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#8A8377]">BATH</p>
                  <p className="mt-0.5 text-xs font-semibold text-[#181715]">
                    {activeSuite.bathrooms
                      .map(
                        (bath) =>
                          `${bath.quantity} ${bath.type}${
                            bath.quantity > 1 ? "s" : ""
                          }`
                      )
                      .join(", ")}
                  </p>
                </div>
              </div>

              {/* Kitchen & Privacy Callout
              <div className="mt-4 rounded-lg border border-[#E6DFD1] bg-white p-3.5 text-xs">
                <p className="font-medium text-[#181715]">
                  {activeSuite.kitchenNote}
                </p>
                <p className="mt-1 text-[#57534A]">
                  {activeSuite.entranceNote}
                </p>
              </div> */}

              {/* Amenity Chips */}
              <div className="mt-4 rounded-lg border border-[#E6DFD1] bg-white p-3 text-xs">
                <div className="flex flex-wrap gap-1.5 items-center">
                  <p className="font-semibold text-[#181715]">Highlights:</p>
                  {activeSuite.highlights.map((item) => (
                    <HighlightPill key={item} text={item} />
                  ))}
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#57534A]">
                <span className="text-xs text-[#57534A]">
                  Cancellation Policy:{" "}
                  {activeSuite.cancellationPolicy?.description ||
                    "No cancellation policy available."}
                </span>
              </p>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-6 pt-4 border-t border-[#E6DFD1] flex items-center justify-between gap-3">
            <span className="text-xs text-[#57534A]">
              Pay at property options
            </span>
            <Link
              href="/contact"
              className="shrink-0 rounded-full bg-[#F2B84B] px-5 py-2.5 text-xs font-semibold text-[#181715] transition-colors hover:bg-[#D99B26]"
            >
              Check Dates →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Individual Interactive 2.5D Suite Group matching the exact architectural plan */
function SuiteRoomGroup({
  id,
  variant,
  active,
  onSelect,
  x,
  y,
  width,
  height,
  code,
  subtitle,
}: {
  id: string;
  /** "standard" = Suites 01 & 03 (Right Bathroom, Left Table & Cupboard)
   *  "mirrored" = Suite 02 (Left Bathroom, Middle Table, Top-Right Cupboard) */
  variant: "standard" | "mirrored";
  active: boolean;
  onSelect: () => void;
  x: number;
  y: number;
  width: number;
  height: number;
  code: string;
  subtitle: string;
}) {
  const isMirrored = variant === "mirrored";
  const bathWidth = isMirrored ? 56 : 54;

  // Bathroom X origin (Left for Suite 02, Right for Suites 01 & 03)
  const bathX = isMirrored ? x : x + width - bathWidth;
  // Partition wall X coordinate separating Bathroom from Bedroom
  const partitionX = isMirrored ? x + bathWidth : x + width - bathWidth;

  // Rear Door Window position on top wall (facing Shared Garden)
  const doorWindowW = 82;
  const doorWindowX = isMirrored ? x + 106 : x + 48;

  // Front Entrance Door position on bottom wall
  const entranceDoorW = 36;
  const entranceDoorX = isMirrored ? x + 74 : x + 16;

  // Table coordinates
  const tableX = isMirrored ? partitionX + 3 : x + 6;
  const tableY = isMirrored ? y + 66 : y + 28;
  const tableW = 24;
  const tableH = 72;

  // Cupboard coordinates
  const cupboardW = 42;
  const cupboardH = 48;
  const cupboardX = isMirrored ? x + width - cupboardW - 6 : x + 6;
  const cupboardY = isMirrored ? y + 10 : y + 108;

  // King Bed coordinates (horizontal orientation against right wall / right partition)
  const bedW = isMirrored ? 108 : 102;
  const bedH = 60;
  const bedX = isMirrored
    ? x + width - bedW - 6
    : partitionX - bedW - 4;
  const bedY = isMirrored ? y + 100 : y + 104;

  // Suite label center X inside main floor area
  const labelCenterX = isMirrored ? x + 166 : x + 114;

  return (
    <motion.g
      id={id}
      onMouseEnter={onSelect}
      onClick={onSelect}
      animate={{ y: active ? -6 : 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      filter={active ? "url(#room-lift-shadow)" : undefined}
      className="cursor-pointer"
    >
      {/* Main Room Outer Shell */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="10"
        fill={active ? "#FDF4DC" : "#FFFFFF"}
        stroke={active ? "#F2B84B" : "#8A8377"}
        strokeWidth={active ? 2.4 : 1.4}
      />

      {/* ================= EN-SUITE BATHROOM ZONE (FULL HEIGHT) ================= */}
      <rect
        x={isMirrored ? bathX + 2 : bathX}
        y={y + 2}
        width={bathWidth - 2}
        height={height - 4}
        rx="6"
        fill="#FCFBF7"
      />

      {/* Bathroom Partition Wall with Top Bathroom Door Opening (y+12 to y+46) */}
      <line
        x1={partitionX}
        y1={y}
        x2={partitionX}
        y2={y + 12}
        stroke="#181715"
        strokeWidth="1.6"
      />
      <line
        x1={partitionX}
        y1={y + 46}
        x2={partitionX}
        y2={y + height}
        stroke="#181715"
        strokeWidth="1.6"
      />

      {/* Bathroom Door Threshold Ticks & Label */}
      <line
        x1={partitionX - 4}
        y1={y + 12}
        x2={partitionX + 4}
        y2={y + 12}
        stroke="#181715"
        strokeWidth="1.4"
      />
      <line
        x1={partitionX - 4}
        y1={y + 46}
        x2={partitionX + 4}
        y2={y + 46}
        stroke="#181715"
        strokeWidth="1.4"
      />
      {/* Subtle Door Leaf Line */}
      <line
        x1={partitionX}
        y1={y + 12}
        x2={isMirrored ? partitionX - 18 : partitionX + 18}
        y2={y + 38}
        stroke="#8A8377"
        strokeWidth="1.1"
        strokeDasharray="2 2"
      />
      <text
        x={isMirrored ? partitionX + 6 : partitionX - 6}
        y={y + 28}
        textAnchor={isMirrored ? "start" : "end"}
        fill="#57534A"
        fontSize="6.5"
        fontFamily="monospace"
        fontWeight="600"
      >
        BATH
      </text>
      <text
        x={isMirrored ? partitionX + 6 : partitionX - 6}
        y={y + 36}
        textAnchor={isMirrored ? "start" : "end"}
        fill="#57534A"
        fontSize="6.5"
        fontFamily="monospace"
        fontWeight="600"
      >
        DOOR
      </text>

      {/* Bathroom Architectural Fixtures (Shower + Vanity + Rotated Label) */}
      <rect
        x={bathX + 9}
        y={y + 62}
        width={bathWidth - 18}
        height={34}
        rx="2"
        fill="none"
        stroke="#8A8377"
        strokeWidth="0.9"
      />
      <line
        x1={bathX + 9}
        y1={y + 62}
        x2={bathX + bathWidth - 9}
        y2={y + 96}
        stroke="#8A8377"
        strokeWidth="0.7"
      />
      <circle
        cx={bathX + bathWidth / 2}
        cy={y + 114}
        r="7"
        fill="none"
        stroke="#8A8377"
        strokeWidth="0.9"
      />
      <text
        x={bathX + bathWidth / 2}
        y={y + 168}
        textAnchor="middle"
        fill="#8A8377"
        fontSize="7.5"
        fontFamily="monospace"
        fontWeight="600"
        letterSpacing="1"
        transform={`rotate(90 ${bathX + bathWidth / 2} ${y + 168})`}
      >
        BATHROOM
      </text>

      {/* ================= REAR DOOR WINDOW (OPENING TO SHARED GARDEN) ================= */}
      <g>
        {/* Clear background break on top wall */}
        <line
          x1={doorWindowX}
          y1={y}
          x2={doorWindowX + doorWindowW}
          y2={y}
          stroke={active ? "#FDF4DC" : "#FFFFFF"}
          strokeWidth="3.5"
        />
        {/* Double-glazed sliding door window rails */}
        <line
          x1={doorWindowX}
          y1={y - 1.5}
          x2={doorWindowX + doorWindowW}
          y2={y - 1.5}
          stroke="#3E6359"
          strokeWidth="1.6"
        />
        <line
          x1={doorWindowX}
          y1={y + 1.5}
          x2={doorWindowX + doorWindowW}
          y2={y + 1.5}
          stroke="#3E6359"
          strokeWidth="1.6"
        />
        {/* Jamb Tick Marks */}
        <line
          x1={doorWindowX}
          y1={y - 5}
          x2={doorWindowX}
          y2={y + 5}
          stroke="#181715"
          strokeWidth="1.5"
        />
        <line
          x1={doorWindowX + doorWindowW}
          y1={y - 5}
          x2={doorWindowX + doorWindowW}
          y2={y + 5}
          stroke="#181715"
          strokeWidth="1.5"
        />
        <text
          x={doorWindowX + doorWindowW / 2}
          y={y + 14}
          textAnchor="middle"
          fill="#3E6359"
          fontSize="6.8"
          fontFamily="monospace"
          fontWeight="700"
        >
          DOOR WINDOW
        </text>
      </g>

      {/* ================= TABLE ================= */}
      <g>
        <rect
          x={tableX}
          y={tableY}
          width={tableW}
          height={tableH}
          rx="3"
          fill="#FCFBF7"
          stroke="#8A8377"
          strokeWidth="1"
        />
        <text
          x={tableX + tableW / 2}
          y={tableY + tableH / 2 + 2}
          textAnchor="middle"
          fill="#57534A"
          fontSize="6.8"
          fontFamily="monospace"
          fontWeight="600"
          transform={`rotate(90 ${tableX + tableW / 2} ${tableY + tableH / 2})`}
        >
          TABLE
        </text>
      </g>

      {/* ================= CUPBOARD ================= */}
      <g>
        <rect
          x={cupboardX}
          y={cupboardY}
          width={cupboardW}
          height={cupboardH}
          rx="5"
          fill="#FCFBF7"
          stroke="#8A8377"
          strokeWidth="1"
        />
        <text
          x={cupboardX + cupboardW / 2}
          y={cupboardY + cupboardH / 2 + 2.5}
          textAnchor="middle"
          fill="#57534A"
          fontSize="6.3"
          fontFamily="monospace"
          fontWeight="600"
        >
          CUPBOARD
        </text>
      </g>

      {/* ================= KING BED (HORIZONTAL ORIENTATION) ================= */}
      <g>
        <rect
          x={bedX}
          y={bedY}
          width={bedW}
          height={bedH}
          rx="5"
          fill="#FFFFFF"
          stroke={active ? "#D99B26" : "#8A8377"}
          strokeWidth="1.2"
        />
        {/* Headboard on Right Side (against Bathroom wall or outer wall) */}
        <rect
          x={bedX + bedW - 8}
          y={bedY}
          width="8"
          height={bedH}
          rx="2"
          fill={active ? "#F2B84B" : "#E6DFD1"}
        />
        {/* Two King Pillows */}
        <rect
          x={bedX + bedW - 24}
          y={bedY + 7}
          width="13"
          height="20"
          rx="3"
          fill="#FCFBF7"
          stroke="#8A8377"
          strokeWidth="0.9"
        />
        <rect
          x={bedX + bedW - 24}
          y={bedY + bedH - 27}
          width="13"
          height="20"
          rx="3"
          fill="#FCFBF7"
          stroke="#8A8377"
          strokeWidth="0.9"
        />
        <text
          x={bedX + (bedW - 24) / 2}
          y={bedY + bedH / 2 + 3}
          textAnchor="middle"
          fill="#57534A"
          fontSize="8"
          fontFamily="monospace"
          fontWeight="600"
        >
          KING BED
        </text>
      </g>

      {/* ================= SUITE CODE & SPEC FOOTER ================= */}
      <text
        x={labelCenterX}
        y={y + height - 22}
        textAnchor="middle"
        fill="#181715"
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="0.5"
      >
        {code}
      </text>
      <text
        x={labelCenterX}
        y={y + height - 10}
        textAnchor="middle"
        fill="#57534A"
        fontSize="7.2"
        fontFamily="monospace"
      >
        {subtitle}
      </text>

      {/* ================= FRONT ROOM ENTRANCE DOOR (BOTTOM WALL) ================= */}
      <g>
        <line
          x1={entranceDoorX}
          y1={y + height}
          x2={entranceDoorX + entranceDoorW}
          y2={y + height}
          stroke={active ? "#D99B26" : "#3E6359"}
          strokeWidth="3.5"
        />
        {/* Door Jamb Ticks */}
        <line
          x1={entranceDoorX}
          y1={y + height - 5}
          x2={entranceDoorX}
          y2={y + height + 5}
          stroke="#181715"
          strokeWidth="1.5"
        />
        <line
          x1={entranceDoorX + entranceDoorW}
          y1={y + height - 5}
          x2={entranceDoorX + entranceDoorW}
          y2={y + height + 5}
          stroke="#181715"
          strokeWidth="1.5"
        />
        {/* Inward Door Swing Leaf */}
        <line
          x1={entranceDoorX}
          y1={y + height}
          x2={entranceDoorX + 24}
          y2={y + height - 20}
          stroke="#3E6359"
          strokeWidth="1.2"
        />
      </g>
    </motion.g>
  );
}