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

const COLORS = {
  ink: "var(--text-primary)",
  inkSoft: "var(--text-secondary)",
  muted: "var(--text-muted)",
  line: "var(--border-hairline)",
  canvas: "var(--bg-canvas)",
  surface: "var(--bg-surface)",
  subtle: "var(--bg-subtle)",
  botanical: "var(--accent-botanical)",
  botanicalBg: "var(--accent-botanical-bg)",
  gold: "var(--accent-primary)",
  goldHover: "var(--accent-hover)",
  goldTint: "var(--accent-tint)",
} as const;

export default function FloorPlanBlueprint({
  suite01Active,
  suite02Active,
  suite03Active,
  handleSelectSuite,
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
                  stroke={COLORS.line}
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
                  floodColor={COLORS.ink}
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
              fill={COLORS.subtle}
              stroke={COLORS.line}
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
                fill={COLORS.botanicalBg}
                stroke={COLORS.botanical}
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
                  fill={suite01Active ? COLORS.goldTint : COLORS.surface}
                  stroke={suite01Active ? COLORS.goldHover : COLORS.botanical}
                  strokeWidth={suite01Active ? 1.8 : 1}
                />
                {/* Two Burner Rings + Prep Sink Line Art */}
                <circle
                  cx="67"
                  cy="64"
                  r="9"
                  fill="none"
                  stroke={COLORS.botanical}
                  strokeWidth="0.9"
                />
                <circle
                  cx="67"
                  cy="64"
                  r="6.5"
                  fill="none"
                  stroke={COLORS.botanical}
                  strokeWidth="0.6"
                />
                <circle
                  cx="67"
                  cy="88"
                  r="7.5"
                  fill="none"
                  stroke={COLORS.botanical}
                  strokeWidth="0.9"
                />
                <text
                  x="95"
                  y="62"
                  textAnchor="middle"
                  fill={COLORS.ink}
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  MINI
                </text>
                <text
                  x="95"
                  y="73"
                  textAnchor="middle"
                  fill={COLORS.botanical}
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  KITCHEN
                </text>
                <text
                  x="95"
                  y="91"
                  textAnchor="middle"
                  fill={COLORS.muted}
                  fontSize="6.5"
                  fontFamily="monospace"
                >
                  (PAIRED)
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
                  fill={suite03Active ? COLORS.goldTint : COLORS.surface}
                  stroke={suite03Active ? COLORS.goldHover : COLORS.botanical}
                  strokeWidth={suite03Active ? 1.8 : 1}
                />
                {/* Two Burner Rings + Prep Sink Line Art */}
                <circle
                  cx="753"
                  cy="64"
                  r="9"
                  fill="none"
                  stroke={COLORS.botanical}
                  strokeWidth="0.9"
                />
                <circle
                  cx="753"
                  cy="64"
                  r="6.5"
                  fill="none"
                  stroke={COLORS.botanical}
                  strokeWidth="0.6"
                />
                <circle
                  cx="753"
                  cy="88"
                  r="7.5"
                  fill="none"
                  stroke={COLORS.botanical}
                  strokeWidth="0.9"
                />
                <text
                  x="725"
                  y="62"
                  textAnchor="middle"
                  fill={COLORS.ink}
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  MINI
                </text>
                <text
                  x="725"
                  y="73"
                  textAnchor="middle"
                  fill={COLORS.botanical}
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  KITCHEN
                </text>
                <text
                  x="725"
                  y="91"
                  textAnchor="middle"
                  fill={COLORS.muted}
                  fontSize="6.5"
                  fontFamily="monospace"
                >
                  (PAIRED)
                </text>
              </g>

              {/* Garden Label & Decorative Plant Markers */}
              <circle cx="154" cy="54" r="14" fill={COLORS.botanical} fillOpacity="0.14" />
              <circle cx="168" cy="62" r="9" fill={COLORS.botanical} fillOpacity="0.22" />
              <circle cx="666" cy="54" r="14" fill={COLORS.botanical} fillOpacity="0.14" />
              <circle cx="652" cy="62" r="9" fill={COLORS.botanical} fillOpacity="0.22" />
              <text
                x="410"
                y="66"
                textAnchor="middle"
                fill={COLORS.botanical}
                fontSize="13"
                fontFamily="monospace"
                fontWeight="700"
                letterSpacing="2.5"
              >
                SHARED TROPICAL GARDEN
              </text>
              <text
                x="410"
                y="86"
                textAnchor="middle"
                fill={COLORS.inkSoft}
                fontSize="8"
                fontFamily="monospace"
              >
                REAR DOOR WINDOWS OPEN HERE
              </text>
            </g>

            {/* ================= 2.5D VILLA BUILDING BASE (GROUND SHADOW) ================= */}
            <rect x="36" y="145" width="238" height="226" rx="10" fill={COLORS.line} />
            <rect x="284" y="145" width="252" height="226" rx="10" fill={COLORS.line} />
            <rect x="546" y="145" width="238" height="226" rx="10" fill={COLORS.line} />

            {/* ================= INTERACTIVE 2.5D SUITE GROUPS ================= */}

            {/* Suite 01 - West Garden Room */}
            <SuiteRoomGroup
              id="room-1"
              variant="standard"
              active={suite01Active}
              onSelect={() => handleSelectSuite("room-1")}
              x={36}
              y={136}
              width={236}
              height={226}
              code="SUITE 01"
              subtitle="17 SQM / 183 SQFT"
            />

            {/* Suite 02 - Center Sanctuary Room (Mirrored Layout) */}
            <SuiteRoomGroup
              id="room-2"
              variant="mirrored"
              active={suite02Active}
              onSelect={() => handleSelectSuite("room-2")}
              x={284}
              y={136}
              width={252}
              height={226}
              code="SUITE 02"
              subtitle="22 SQM / 237 SQFT"
            />

            {/* Suite 03 - East Garden Room */}
            <SuiteRoomGroup
              id="room-3"
              variant="standard"
              active={suite03Active}
              onSelect={() => handleSelectSuite("room-3")}
              x={548}
              y={136}
              width={236}
              height={226}
              code="SUITE 03"
              subtitle="17 SQM / 183 SQFT"
            />

            {/* ================= OUTER VILLA WALLS (DRAWN ON TOP FOR DEPTH) ================= */}
            <g pointerEvents="none">
              <rect
                x="36"
                y="136"
                width="236"
                height="226"
                rx="10"
                fill="none"
                stroke={COLORS.ink}
                strokeWidth="2.2"
              />
              <rect
                x="284"
                y="136"
                width="252"
                height="226"
                rx="10"
                fill="none"
                stroke={COLORS.ink}
                strokeWidth="2.2"
              />
              <rect
                x="548"
                y="136"
                width="236"
                height="226"
                rx="10"
                fill="none"
                stroke={COLORS.ink}
                strokeWidth="2.2"
              />
              {/* Thick Structural Partition Walls Between Suites */}
              <rect x="275" y="136" width="6" height="230" rx="2" fill={COLORS.ink} />
              <rect x="539" y="136" width="6" height="230" rx="2" fill={COLORS.ink} />
            </g>

            {/* ================= EXTERIOR: FRONT ACCESS CORRIDOR & ENTRANCE ================= */}
            <g pointerEvents="none">
              {/* Corridor Zone Background */}
              <rect
                x="36"
                y="370"
                width="748"
                height="74"
                rx="10"
                fill="rgba(244,239,228,0.4)"
                stroke="none"
              />
              <text
                x="410"
                y="408"
                textAnchor="middle"
                fill={COLORS.inkSoft}
                fontSize="10"
                fontFamily="monospace"
                fontWeight="600"
                letterSpacing="2"
              >
                FRONT ACCESS CORRIDOR
              </text>

              {/* 3 Entrance Marker Badges mapped exactly to the front doors */}
              {[
                { cx: 70, label: "01", active: suite01Active },
                { cx: 376, label: "02", active: suite02Active },
                { cx: 582, label: "03", active: suite03Active },
              ].map((marker) => (
                <g key={marker.label}>
                  <line
                    x1={marker.cx}
                    y1="382"
                    x2={marker.cx}
                    y2="416"
                    stroke={marker.active ? COLORS.goldHover : COLORS.botanical}
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <polygon
                    points={`${marker.cx},382 ${marker.cx - 4},389 ${marker.cx + 4},389`}
                    fill={marker.active ? COLORS.goldHover : COLORS.botanical}
                  />
                  <circle
                    cx={marker.cx}
                    cy="434"
                    r="16"
                    fill={marker.active ? COLORS.goldTint : COLORS.surface}
                    stroke={marker.active ? COLORS.goldHover : COLORS.botanical}
                    strokeWidth={marker.active ? 1.8 : 1.2}
                  />
                  <text
                    x={marker.cx}
                    y="438"
                    textAnchor="middle"
                    fill={COLORS.ink}
                    fontSize="9"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    {marker.label}
                  </text>
                </g>
              ))}

              {/* Main Entrance Badge */}
              <path
                d="M 36 454 L 410 454 L 410 466 L 36 466 Z"
                fill="none"
              />
              <rect
                x="340"
                y="448"
                width="140"
                height="24"
                rx="12"
                fill={COLORS.surface}
                stroke={COLORS.line}
              />
              <circle cx="362" cy="460" r="10.5" fill={COLORS.goldTint} />
              <text
                x="362"
                y="463"
                textAnchor="middle"
                fill={COLORS.ink}
                fontSize="10"
                fontWeight="700"
              >
                &darr;
              </text>
              <text
                x="420"
                y="463.5"
                textAnchor="middle"
                fill={COLORS.ink}
                fontSize="8.5"
                fontFamily="monospace"
                fontWeight="700"
                letterSpacing="0.8"
              >
                MAIN ENTRANCE
              </text>
            </g>
          </svg>
        </div>

        <Legend />
      </div>
    </div>
  );
}


