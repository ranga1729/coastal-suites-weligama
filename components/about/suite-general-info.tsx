import { VillaSuite } from "@/types/types";

interface Props {
  levelPosition: VillaSuite["levelPosition"];
  level: VillaSuite["level"];
  name: VillaSuite["name"];
  sizeSqm: VillaSuite["sizeSqm"];
  className?: string;
}

export default function SuiteGeneralInfo({
  levelPosition,
  level,
  name,
  sizeSqm,
  className = "mt-5",
}: Props) {
  return (
    <div
      className={`flex items-baseline justify-between gap-2 ${className}`}
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-[#3E6359]">
          {levelPosition} · {level}
        </p>
        <h4 className="mt-1 text-2xl font-medium text-[#181715]">
          {name}
        </h4>
      </div>
      <span className="shrink-0 rounded-lg bg-[#FDF4DC] px-3 py-1 font-mono text-sm font-semibold text-[#181715]">
        {sizeSqm} sqm
      </span>
    </div>
  );
}