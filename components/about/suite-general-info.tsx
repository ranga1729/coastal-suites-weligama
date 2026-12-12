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
      className={`flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between ${className}`}
    >
      <div className="min-w-0">
        <p className="font-mono text-[11px] uppercase tracking-wider text-(--accent-botanical)">
          {levelPosition} &middot; {level}
        </p>
        <h4 className="mt-1 font-serif text-2xl font-medium leading-tight text-(--text-primary)">
          {name}
        </h4>
      </div>
      <span className="inline-flex w-fit shrink-0 rounded-lg bg-(--accent-tint) px-3 py-1 font-mono text-sm font-semibold text-(--text-primary)">
        {sizeSqm} sqm
      </span>
    </div>
  );
}
