import { motion, useReducedMotion } from "motion/react";

const COLORS = {
  ink: "var(--text-primary)",
  inkSoft: "var(--text-secondary)",
  muted: "var(--text-muted)",
  line: "var(--border-hairline)",
  canvas: "var(--bg-canvas)",
  surface: "var(--bg-surface)",
  subtle: "var(--bg-subtle)",
  botanical: "var(--accent-botanical)",
  gold: "var(--accent-primary)",
  goldHover: "var(--accent-hover)",
  goldTint: "var(--accent-tint)",
} as const;

/* Individual Interactive 2.5D Suite Group matching the exact architectural plan */
export default function SuiteRoomGroup({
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
  const prefersReducedMotion = useReducedMotion();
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
      animate={{ y: active && !prefersReducedMotion ? -6 : 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 320, damping: 26 }
      }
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
        fill={active ? COLORS.goldTint : COLORS.surface}
        stroke={active ? COLORS.gold : COLORS.muted}
        strokeWidth={active ? 2.4 : 1.4}
      />

      {/* ================= EN-SUITE BATHROOM ZONE (FULL HEIGHT) ================= */}
      <rect
        x={isMirrored ? bathX + 2 : bathX}
        y={y + 2}
        width={bathWidth - 2}
        height={height - 4}
        rx="6"
        fill={COLORS.canvas}
      />

      {/* Bathroom Partition Wall with Top Bathroom Door Opening (y+12 to y+46) */}
      <line
        x1={partitionX}
        y1={y}
        x2={partitionX}
        y2={y + 12}
        stroke={COLORS.ink}
        strokeWidth="1.6"
      />
      <line
        x1={partitionX}
        y1={y + 46}
        x2={partitionX}
        y2={y + height}
        stroke={COLORS.ink}
        strokeWidth="1.6"
      />

      {/* Bathroom Door Threshold Ticks & Label */}
      <line
        x1={partitionX - 4}
        y1={y + 12}
        x2={partitionX + 4}
        y2={y + 12}
        stroke={COLORS.ink}
        strokeWidth="1.4"
      />
      <line
        x1={partitionX - 4}
        y1={y + 46}
        x2={partitionX + 4}
        y2={y + 46}
        stroke={COLORS.ink}
        strokeWidth="1.4"
      />
      {/* Subtle Door Leaf Line */}
      <line
        x1={partitionX}
        y1={y + 12}
        x2={isMirrored ? partitionX - 18 : partitionX + 18}
        y2={y + 38}
        stroke={COLORS.muted}
        strokeWidth="1.1"
        strokeDasharray="2 2"
      />
      <text
        x={isMirrored ? partitionX + 6 : partitionX - 6}
        y={y + 28}
        textAnchor={isMirrored ? "start" : "end"}
        fill={COLORS.inkSoft}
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
        fill={COLORS.inkSoft}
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
        stroke={COLORS.muted}
        strokeWidth="0.9"
      />
      <line
        x1={bathX + 9}
        y1={y + 62}
        x2={bathX + bathWidth - 9}
        y2={y + 96}
        stroke={COLORS.muted}
        strokeWidth="0.7"
      />
      <circle
        cx={bathX + bathWidth / 2}
        cy={y + 114}
        r="7"
        fill="none"
        stroke={COLORS.muted}
        strokeWidth="0.9"
      />
      <text
        x={bathX + bathWidth / 2}
        y={y + 168}
        textAnchor="middle"
        fill={COLORS.muted}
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
          stroke={active ? COLORS.goldTint : COLORS.surface}
          strokeWidth="3.5"
        />
        {/* Double-glazed sliding door window rails */}
        <line
          x1={doorWindowX}
          y1={y - 1.5}
          x2={doorWindowX + doorWindowW}
          y2={y - 1.5}
          stroke={COLORS.botanical}
          strokeWidth="1.6"
        />
        <line
          x1={doorWindowX}
          y1={y + 1.5}
          x2={doorWindowX + doorWindowW}
          y2={y + 1.5}
          stroke={COLORS.botanical}
          strokeWidth="1.6"
        />
        {/* Jamb Tick Marks */}
        <line
          x1={doorWindowX}
          y1={y - 5}
          x2={doorWindowX}
          y2={y + 5}
          stroke={COLORS.ink}
          strokeWidth="1.5"
        />
        <line
          x1={doorWindowX + doorWindowW}
          y1={y - 5}
          x2={doorWindowX + doorWindowW}
          y2={y + 5}
          stroke={COLORS.ink}
          strokeWidth="1.5"
        />
        <text
          x={doorWindowX + doorWindowW / 2}
          y={y - 10}
          textAnchor="middle"
          fill={COLORS.botanical}
          fontSize="6.5"
          fontFamily="monospace"
          fontWeight="600"
        >
          DOOR WINDOW
        </text>
      </g>

      {/* ================= FRONT ENTRANCE DOOR (BOTTOM WALL) ================= */}
      <g>
        {/* Clear background break on bottom wall */}
        <line
          x1={entranceDoorX}
          y1={y + height}
          x2={entranceDoorX + entranceDoorW}
          y2={y + height}
          stroke={active ? COLORS.canvas : COLORS.subtle}
          strokeWidth="3.5"
        />
        {/* Door Threshold Jambs */}
        <line
          x1={entranceDoorX}
          y1={y + height - 5}
          x2={entranceDoorX}
          y2={y + height + 5}
          stroke={COLORS.muted}
          strokeWidth="1.5"
        />
        <line
          x1={entranceDoorX + entranceDoorW}
          y1={y + height - 5}
          x2={entranceDoorX + entranceDoorW}
          y2={y + height + 5}
          stroke={COLORS.muted}
          strokeWidth="1.5"
        />
        <text
          x={entranceDoorX + entranceDoorW / 2}
          y={y + height + 14}
          textAnchor="middle"
          fill={COLORS.inkSoft}
          fontSize="6.5"
          fontFamily="monospace"
          fontWeight="600"
        >
          ENTRANCE
        </text>
      </g>

      {/* ================= BEDROOM FURNITURE (DYNAMIC LAYOUT) ================= */}

      {/* Work Table (Left side standard, Middle mirrored) */}
      <rect
        x={tableX}
        y={tableY}
        width={tableW}
        height={tableH}
        rx="4"
        fill={COLORS.surface}
        stroke={active ? COLORS.goldHover : COLORS.muted}
        strokeWidth="0.9"
      />
      {/* Chair tucked under the table */}
      <rect
        x={tableX + 6}
        y={tableY + 24}
        width={12}
        height={24}
        rx="3"
        fill={active ? COLORS.gold : COLORS.line}
        stroke="none"
      />
      {/* Rug Mat under table (Standard layout only) */}
      {!isMirrored && (
        <rect
          x={tableX - 2}
          y={tableY + 6}
          width={tableW + 4}
          height={40}
          rx="2"
          fill={COLORS.canvas}
          stroke={COLORS.muted}
          strokeWidth="0.5"
          strokeDasharray="2 2"
        />
      )}
      <text
        x={tableX + tableW / 2}
        y={tableY + 62}
        textAnchor="middle"
        fill={COLORS.inkSoft}
        fontSize="6.5"
        fontFamily="monospace"
        transform={`rotate(-90 ${tableX + tableW / 2} ${tableY + 62})`}
      >
        TABLE
      </text>

      {/* Cupboard (Bottom-left standard, Top-right mirrored) */}
      <g>
        <rect
          x={cupboardX}
          y={cupboardY}
          width={cupboardW}
          height={cupboardH}
          rx="3"
          fill={COLORS.canvas}
          stroke={COLORS.muted}
          strokeWidth="0.9"
        />
        <line
          x1={cupboardX + cupboardW / 2}
          y1={cupboardY}
          x2={cupboardX + cupboardW / 2}
          y2={cupboardY + cupboardH}
          stroke={COLORS.muted}
          strokeWidth="0.6"
        />
        <text
          x={cupboardX + cupboardW / 2}
          y={cupboardY + 26}
          textAnchor="middle"
          fill={COLORS.inkSoft}
          fontSize="7"
          fontFamily="monospace"
        >
          CUPBOARD
        </text>
      </g>

      {/* King Bed (Horizontal orientation) */}
      <rect
        x={bedX}
        y={bedY}
        width={bedW}
        height={bedH}
        rx="6"
        fill={active ? COLORS.goldTint : COLORS.surface}
        stroke={active ? COLORS.goldHover : COLORS.muted}
        strokeWidth="1.2"
      />
      {/* Pillows */}
      <rect
        x={bedX + 6}
        y={bedY + 8}
        width={20}
        height={44}
        rx="4"
        fill={active ? COLORS.gold : COLORS.line}
      />
      <rect
        x={bedX + bedW - 26}
        y={bedY + 8}
        width={20}
        height={44}
        rx="4"
        fill={active ? COLORS.gold : COLORS.line}
      />
      <text
        x={bedX + bedW / 2}
        y={bedY + 36}
        textAnchor="middle"
        fill={COLORS.ink}
        fontSize="8.5"
        fontWeight="700"
        fontFamily="monospace"
        letterSpacing="1.5"
      >
        KING BED
      </text>

      {/* ================= SUITE TEXT LABELS (CENTERED) ================= */}
      <text
        x={labelCenterX}
        y={y + 42}
        textAnchor="middle"
        fill={COLORS.inkSoft}
        fontSize="11"
        fontFamily="monospace"
        fontWeight="700"
        letterSpacing="1.5"
      >
        {code}
      </text>
      <text
        x={labelCenterX}
        y={y + 60}
        textAnchor="middle"
        fill={active ? COLORS.goldHover : COLORS.botanical}
        fontSize="8.5"
        fontFamily="monospace"
        fontWeight="600"
      >
        {subtitle}
      </text>

      {/* EN-SUITE Label Pill */}
      <g transform={`translate(${labelCenterX - 30}, ${y + 70})`}>
        <rect
          width="60"
          height="18"
          rx="9"
          fill="none"
          stroke={COLORS.ink}
          strokeWidth="0.8"
        />
        <text
          x="30"
          y="11.5"
          textAnchor="middle"
          fill={COLORS.ink}
          fontSize="7.5"
          fontFamily="monospace"
          fontWeight="700"
          letterSpacing="0.8"
        >
          EN-SUITE
        </text>
      </g>

      {/* MAX 2 GUESTS */}
      <text
        x={labelCenterX}
        y={y + 196}
        textAnchor="middle"
        fill={COLORS.botanical}
        fontSize="7"
        fontFamily="monospace"
        fontWeight="600"
        letterSpacing="0.5"
      >
        MAX 2 GUESTS
      </text>
    </motion.g>
  );
}
