import { Bath, BedDouble, Wind } from "lucide-react";
import type { SuiteSpecsGridProps } from "@/types/availability";

function formatBeds(suite: SuiteSpecsGridProps["suiteInfo"]): string {
  return suite.beds
    .map(
      (bed) =>
        `${bed.quantity} ${bed.type}${bed.quantity > 1 ? " Beds" : " Bed"}`
    )
    .join(", ");
}

function formatBathrooms(suite: SuiteSpecsGridProps["suiteInfo"]): string {
  return suite.bathrooms
    .map(
      (bath) =>
        `${bath.quantity} ${bath.type}${bath.quantity > 1 ? "s" : ""}`
    )
    .join(", ");
}

export default function SuiteSpecsGrid({ suiteInfo }: SuiteSpecsGridProps) {
  return (
    <div className="mt-4 grid grid-cols-3 gap-2 border-y border-(--border-hairline) py-3.5 text-center">
      <div className="flex flex-col items-center">
        <BedDouble className="size-4 text-(--accent-botanical)" />
        <p className="mt-1 font-mono text-[10px] text-(--text-muted)">BED</p>
        <p className="mt-0.5 text-xs font-semibold text-(--text-primary)">
          {formatBeds(suiteInfo)}
        </p>
      </div>
      <div className="flex flex-col items-center border-x border-(--border-hairline)">
        <Wind className="size-4 text-(--accent-botanical)" />
        <p className="mt-1 font-mono text-[10px] text-(--text-muted)">CLIMATE</p>
        <p className="mt-0.5 text-xs font-semibold text-(--text-primary)">
          Full AC
        </p>
      </div>
      <div className="flex flex-col items-center">
        <Bath className="size-4 text-(--accent-botanical)" />
        <p className="mt-1 font-mono text-[10px] text-(--text-muted)">BATH</p>
        <p className="mt-0.5 text-xs font-semibold text-(--text-primary)">
          {formatBathrooms(suiteInfo)}
        </p>
      </div>
    </div>
  );
}
