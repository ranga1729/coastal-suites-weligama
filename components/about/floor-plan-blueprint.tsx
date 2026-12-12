import { VillaSuite } from "@/types/types";
import Legend from "./legend";
import SuiteRoomGroup from "./suite-room-group";

type SuiteId = VillaSuite["id"];

interface Props {
  suite01Active: boolean;
  suite02Active: boolean;
  suite03Active: boolean;
  handleSelectSuite: (id: SuiteId) => void;
  isHighlighted: (id: SuiteId) => boolean;
}

export default function FloorPlanBlueprint({
  suite01Active,
  suite02Active,
  suite03Active,
  handleSelectSuite,
  isHighlighted,
}: Props) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-(--border-hairline) bg-(--bg-canvas) p-3 md:p-4">
      <p className="mb-2 px-1 font-mono text-[10px] uppercase tracking-[0.08em] text-(--text-muted) sm:hidden">
        Swipe to explore the full plan
      </p>
      <div className="relative">
        <div className="-mx-1 overflow-x-auto overscroll-x-contain px-1 pb-1 [webkit-overflow-scrolling:touch] sm:mx-0 sm:overflow-visible sm:px-0">
          <svg
            viewBox="0 0 820 482"
            className="h-auto w-full min-w-[680px] select-none overflow-visible sm:min-w-0"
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
                Direct rear access via each suite&apos;s door window &middot;
                Outdoor dining &amp; greenery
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
                &rarr;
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
                TOWN &amp; CAFES &rarr;
              </text>
            </g>
          </svg>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-(--bg-canvas) to-transparent sm:hidden" />
      </div>

      {/* Compact Legend Bar under SVG */}
      <Legend />
    </div>
  );
}
