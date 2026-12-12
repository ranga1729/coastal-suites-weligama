import { motion, useReducedMotion } from "motion/react";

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
