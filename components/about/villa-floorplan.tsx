"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { VILLA_SUITES } from "@/data/data";
import { VillaSuite } from "@/types/types";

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
            Hover or tap any suite on the villa plan to inspect room size,
            amenities, and private garden access.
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
        {/* Left 7 Cols: Custom 2.5D Interactive SVG Blueprint */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[#E6DFD1] bg-[#FCFBF7] p-3 md:p-4">
          <svg
            viewBox="0 0 760 460"
            className="w-full h-auto select-none overflow-visible"
            role="img"
            aria-label="Interactive architectural floor plan of Coastal Suites Weligama showing three separate suites with private external entrances facing a shared tropical garden"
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

            {/* Plot Background & Grid */}
            <rect
              x="8"
              y="8"
              width="744"
              height="444"
              rx="16"
              fill="#F4EFE4"
              stroke="#E6DFD1"
              strokeWidth="1.5"
            />
            <rect
              x="8"
              y="8"
              width="744"
              height="444"
              rx="16"
              fill="url(#villa-grid)"
            />

            {/* Rear Tropical Greenery Perimeter */}
            <g opacity="0.85">
              <circle cx="52" cy="40" r="16" fill="#EBF1EE" stroke="#3E6359" strokeWidth="1" />
              <circle cx="195" cy="36" r="13" fill="#EBF1EE" stroke="#3E6359" strokeWidth="1" />
              <circle cx="380" cy="34" r="15" fill="#EBF1EE" stroke="#3E6359" strokeWidth="1" />
              <circle cx="565" cy="36" r="13" fill="#EBF1EE" stroke="#3E6359" strokeWidth="1" />
              <circle cx="708" cy="40" r="16" fill="#EBF1EE" stroke="#3E6359" strokeWidth="1" />
              <text
                x="380"
                y="40"
                textAnchor="middle"
                fill="#3E6359"
                fontSize="10"
                fontFamily="monospace"
                letterSpacing="1.5"
              >
                QUIET RESIDENTIAL GARDEN PERIMETER
              </text>
            </g>

            {/* Stationary 2.5D Foundation Slabs (creates depth when rooms lift) */}
            <rect x="48" y="76" width="212" height="190" rx="10" fill="#E6DFD1" />
            <rect x="268" y="76" width="224" height="190" rx="10" fill="#E6DFD1" />
            <rect x="500" y="76" width="212" height="190" rx="10" fill="#E6DFD1" />

            {/* ================= SUITE 01 (WEST WING) ================= */}
            <RoomGroup
              id="suite-01"
              active={isHighlighted("room-1")}
              onSelect={() => handleSelectSuite("room-1")}
              x={48}
              y={68}
              width={212}
              height={190}
              code="SUITE 01"
              subtitle="24 SQM · MINI-KITCHEN"
              hasKitchen={true}
            />

            {/* ================= SUITE 02 (CENTER 22 SQM) ================= */}
            <RoomGroup
              id="suite-02"
              active={isHighlighted("room-2")}
              onSelect={() => handleSelectSuite("room-2")}
              x={268}
              y={68}
              width={224}
              height={190}
              code="SUITE 02"
              subtitle="22 SQM · SLEEP SANCTUARY"
              hasKitchen={false}
            />

            {/* ================= SUITE 03 (EAST WING) ================= */}
            <RoomGroup
              id="suite-03"
              active={isHighlighted("room-3")}
              onSelect={() => handleSelectSuite("room-3")}
              x={500}
              y={68}
              width={212}
              height={190}
              code="SUITE 03"
              subtitle="24 SQM · MINI-KITCHEN"
              hasKitchen={true}
            />

            {/* Solid Acoustic Dividing Walls (No Interconnecting Doors) */}
            <g>
              <rect x="261" y="66" width="6" height="196" rx="2" fill="#181715" />
              <rect x="493" y="66" width="6" height="196" rx="2" fill="#181715" />

              {/* Callout Pills Highlighting Separation */}
              <g transform="translate(264, 158)">
                <rect
                  x="-34"
                  y="-11"
                  width="68"
                  height="22"
                  rx="11"
                  fill="#181715"
                />
                <text
                  x="0"
                  y="3"
                  textAnchor="middle"
                  fill="#FCFBF7"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  SOLID WALL
                </text>
              </g>

              <g transform="translate(496, 158)">
                <rect
                  x="-34"
                  y="-11"
                  width="68"
                  height="22"
                  rx="11"
                  fill="#181715"
                />
                <text
                  x="0"
                  y="3"
                  textAnchor="middle"
                  fill="#FCFBF7"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  SOLID WALL
                </text>
              </g>
            </g>

            {/* ================= SHARED TROPICAL GARDEN & WALKWAY ================= */}
            <g>
              {/* Garden Lawn Area */}
              <rect
                x="48"
                y="296"
                width="664"
                height="86"
                rx="12"
                fill="#EBF1EE"
                stroke="#3E6359"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* Three Private Entry Arrows from Garden */}
              {[154, 380, 606].map((centerX, idx) => (
                <g key={centerX}>
                  <line
                    x1={centerX}
                    y1="296"
                    x2={centerX}
                    y2="269"
                    stroke="#3E6359"
                    strokeWidth="2"
                  />
                  <polygon
                    points={`${centerX},263 ${centerX - 5},272 ${centerX + 5},272`}
                    fill="#3E6359"
                  />
                  <rect
                    x={centerX - 46}
                    y="304"
                    width="92"
                    height="18"
                    rx="9"
                    fill="#FFFFFF"
                    stroke="#3E6359"
                    strokeWidth="0.8"
                  />
                  <text
                    x={centerX}
                    y="316"
                    textAnchor="middle"
                    fill="#3E6359"
                    fontSize="8.5"
                    fontFamily="monospace"
                    fontWeight="600"
                  >
                    PRIVATE ENTRY 0{idx + 1}
                  </text>
                </g>
              ))}

              {/* Botanical Foliage Clusters */}
              <circle cx="80" cy="354" r="14" fill="#3E6359" fillOpacity="0.16" />
              <circle cx="94" cy="360" r="10" fill="#3E6359" fillOpacity="0.24" />
              <circle cx="680" cy="354" r="14" fill="#3E6359" fillOpacity="0.16" />
              <circle cx="666" cy="360" r="10" fill="#3E6359" fillOpacity="0.24" />

              <text
                x="380"
                y="354"
                textAnchor="middle"
                fill="#3E6359"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="600"
                letterSpacing="1.8"
              >
                SHARED TROPICAL GARDEN GROUNDS
              </text>
              <text
                x="380"
                y="370"
                textAnchor="middle"
                fill="#57534A"
                fontSize="10"
              >
                Open-air garden access · Zero shared indoor corridors
              </text>
            </g>

            {/* ================= BEACH PROXIMITY COMPASS BAR ================= */}
            <g transform="translate(48, 398)">
              <rect
                x="0"
                y="0"
                width="664"
                height="38"
                rx="19"
                fill="#FFFFFF"
                stroke="#E6DFD1"
                strokeWidth="1.2"
              />
              <circle cx="24" cy="19" r="11" fill="#FDF4DC" />
              <text
                x="24"
                y="23"
                textAnchor="middle"
                fill="#181715"
                fontSize="12"
                fontWeight="700"
              >
                ←
              </text>
              <text
                x="44"
                y="23"
                fill="#181715"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="600"
              >
                500M FLAT WALK (~6 MIN) TO WELIGAMA BEACH & SURF BREAK
              </text>
              <text
                x="646"
                y="23"
                textAnchor="end"
                fill="#8A8377"
                fontSize="10"
                fontFamily="monospace"
              >
                TOWN & CAFES →
              </text>
            </g>
          </svg>

          {/* Compact Legend Bar under SVG */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 text-xs text-[#57534A]">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm border border-[#F2B84B] bg-[#FDF4DC]" />
                Selected Suite
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-1.5 rounded-xs bg-[#181715]" />
                Solid Non-Connecting Wall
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
                of all three independent suites and the garden grounds.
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
                    Includes <strong className="text-[#181715]">2 suites with mini-kitchens</strong> (Suites 01 & 03) plus the <strong className="text-[#181715]">22 sqm center suite</strong> (Suite 02).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#3E6359] font-bold">✓</span>
                  <span>
                    Each couple or pair enjoys a separate external door and private AC bedroom.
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
              {/* Suite Selector Pills for Quick Mobile Switching */}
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
                    {activeSuite.beds.map((bed) => `${bed.quantity} ${bed.type + " Size"}${bed.quantity > 1 ? " Beds" : " Bed"}`).join(", ")}
                  </p>
                </div>
                <div className="border-x border-[#E6DFD1]">
                  <p className="font-mono text-[11px] text-[#8A8377]">CLIMATE</p>
                  <p className="mt-0.5 text-xs font-semibold text-[#181715]">
                    Full AC
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#8A8377]">BATH</p>
                  <p className="mt-0.5 text-xs font-semibold text-[#181715]">
                    {activeSuite.bathrooms.map((bath) => `${bath.quantity} ${bath.type}${bath.quantity > 1 ? "s" : ""}`).join(", ")}
                  </p>
                </div>
              </div>

              {/* Kitchen & Privacy Callout */}
              <div className="mt-4 rounded-lg border border-[#E6DFD1] bg-white p-3.5 text-xs">
                <p className="font-medium text-[#181715]">
                  {activeSuite.kitchenNote}
                </p>
                <p className="mt-1 text-[#57534A]">
                  {activeSuite.entranceNote}
                </p>
              </div>

              {/* Amenity Chips */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {activeSuite.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#E6DFD1] bg-white px-3 py-1 text-xs text-[#57534A]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#57534A]">
                <span className="text-xs text-[#57534A]">
                  Cancellation Policy: {activeSuite.cancellationPolicy?.description || "No cancellation policy available."}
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

/* Individual Interactive 2.5D Room Group inside the SVG */
function RoomGroup({
  id,
  active,
  onSelect,
  x,
  y,
  width,
  height,
  code,
  subtitle,
  hasKitchen,
}: {
  id: string;
  active: boolean;
  onSelect: () => void;
  x: number;
  y: number;
  width: number;
  height: number;
  code: string;
  subtitle: string;
  hasKitchen: boolean;
}) {
  const bathWidth = 72;
  const bathHeight = 58;
  const bedWidth = 84;
  const bedHeight = 68;
  const bedX = x + (width - bedWidth) / 2;
  const bedY = y + 84;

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
      {/* Main Room Shell */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="10"
        fill={active ? "#FDF4DC" : "#FFFFFF"}
        stroke={active ? "#F2B84B" : "#8A8377"}
        strokeWidth={active ? 2.5 : 1.4}
      />

      {/* En-Suite Bathroom Zone (Top-Left of Room) */}
      <rect
        x={x + 8}
        y={y + 8}
        width={bathWidth}
        height={bathHeight}
        rx="4"
        fill="#FCFBF7"
        stroke="#E6DFD1"
        strokeWidth="1.2"
      />
      {/* Shower & Vanity Line Art */}
      <rect
        x={x + 13}
        y={y + 13}
        width="24"
        height="24"
        rx="2"
        fill="none"
        stroke="#8A8377"
        strokeWidth="0.9"
      />
      <line
        x1={x + 13}
        y1={y + 13}
        x2={x + 37}
        y2={y + 37}
        stroke="#8A8377"
        strokeWidth="0.7"
      />
      <circle
        cx={x + 62}
        cy={y + 22}
        r="6"
        fill="none"
        stroke="#8A8377"
        strokeWidth="0.9"
      />
      <text
        x={x + 44}
        y={y + 57}
        textAnchor="middle"
        fill="#8A8377"
        fontSize="7.5"
        fontFamily="monospace"
      >
        EN-SUITE
      </text>

      {/* Top-Right Zone: Mini-Kitchen (Suites 01 & 03) OR Fridge/Coffee Nook (Suite 02) */}
      {hasKitchen ? (
        <g>
          <rect
            x={x + width - 78}
            y={y + 8}
            width="70"
            height="32"
            rx="4"
            fill="#EBF1EE"
            stroke="#3E6359"
            strokeWidth="0.9"
          />
          <circle
            cx={x + width - 60}
            cy={y + 21}
            r="5"
            fill="none"
            stroke="#3E6359"
            strokeWidth="0.9"
          />
          <circle
            cx={x + width - 44}
            cy={y + 21}
            r="5"
            fill="none"
            stroke="#3E6359"
            strokeWidth="0.9"
          />
          <text
            x={x + width - 43}
            y={y + 36}
            textAnchor="middle"
            fill="#3E6359"
            fontSize="7"
            fontFamily="monospace"
            fontWeight="600"
          >
            MINI-KITCHEN
          </text>
        </g>
      ) : (
        <g>
          <rect
            x={x + width - 78}
            y={y + 8}
            width="70"
            height="32"
            rx="4"
            fill="#FCFBF7"
            stroke="#E6DFD1"
            strokeWidth="1"
          />
          <text
            x={x + width - 43}
            y={y + 27}
            textAnchor="middle"
            fill="#8A8377"
            fontSize="7"
            fontFamily="monospace"
          >
            MINI-FRIDGE
          </text>
        </g>
      )}

      {/* AC Unit Indicator on Upper Wall */}
      <rect
        x={x + bathWidth + 14}
        y={y + 46}
        width="36"
        height="8"
        rx="2"
        fill="#EBF1EE"
        stroke="#3E6359"
        strokeWidth="0.8"
      />
      <text
        x={x + bathWidth + 32}
        y={y + 64}
        textAnchor="middle"
        fill="#3E6359"
        fontSize="7"
        fontFamily="monospace"
      >
        AC
      </text>

      {/* King-Size Bed Architectural Symbol */}
      <g>
        <rect
          x={bedX}
          y={bedY}
          width={bedWidth}
          height={bedHeight}
          rx="5"
          fill="#FFFFFF"
          stroke={active ? "#D99B26" : "#8A8377"}
          strokeWidth="1.2"
        />
        {/* Headboard */}
        <rect
          x={bedX}
          y={bedY}
          width={bedWidth}
          height="8"
          rx="2"
          fill={active ? "#F2B84B" : "#E6DFD1"}
        />
        {/* Left & Right King Pillows */}
        <rect
          x={bedX + 10}
          y={bedY + 13}
          width="28"
          height="14"
          rx="3"
          fill="#FCFBF7"
          stroke="#8A8377"
          strokeWidth="0.9"
        />
        <rect
          x={bedX + bedWidth - 38}
          y={bedY + 13}
          width="28"
          height="14"
          rx="3"
          fill="#FCFBF7"
          stroke="#8A8377"
          strokeWidth="0.9"
        />
        <text
          x={x + width / 2}
          y={bedY + 48}
          textAnchor="middle"
          fill="#57534A"
          fontSize="8.5"
          fontFamily="monospace"
          fontWeight="600"
        >
          KING BED
        </text>
      </g>

      {/* Suite Code & Spec Footer inside Room */}
      <text
        x={x + width / 2}
        y={y + height - 22}
        textAnchor="middle"
        fill="#181715"
        fontSize="12"
        fontWeight="700"
        letterSpacing="0.5"
      >
        {code}
      </text>
      <text
        x={x + width / 2}
        y={y + height - 9}
        textAnchor="middle"
        fill="#57534A"
        fontSize="8"
        fontFamily="monospace"
      >
        {subtitle}
      </text>

      {/* External Garden Door Swing Threshold on Bottom Wall */}
      <line
        x1={x + width / 2 - 16}
        y1={y + height}
        x2={x + width / 2 + 16}
        y2={y + height}
        stroke="#3E6359"
        strokeWidth="3.5"
      />
    </motion.g>
  );
}