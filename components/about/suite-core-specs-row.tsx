import { VillaSuite } from "@/types/types";

interface Props {
  beds: VillaSuite["beds"];
  bathrooms: VillaSuite["bathrooms"];
  climate?: string;
  className?: string;
}

function formatBeds(beds: VillaSuite["beds"]): string {
  if (beds.length === 0) {
    return "No bed details";
  }

  return beds
    .map(
      (bed) =>
        `${bed.quantity} ${bed.type} Size ${bed.quantity > 1 ? "Beds" : "Bed"}`
    )
    .join(", ");
}

function formatBathrooms(bathrooms: VillaSuite["bathrooms"]): string {
  if (bathrooms.length === 0) {
    return "No bath details";
  }

  return bathrooms
    .map(
      (bath) =>
        `${bath.quantity} ${bath.type}${bath.quantity > 1 ? "s" : ""}`
    )
    .join(", ");
}

export default function SuiteCoreSpecsRow({
  beds,
  bathrooms,
  climate = "Full A/C",
  className = "mt-4",
}: Props) {
  return (
    <div
      className={`grid grid-cols-3 gap-2 border-y border-[#E6DFD1] py-3.5 text-center ${className}`}
    >
      <div>
        <p className="font-mono text-[11px] text-[#8A8377]">BED</p>
        <p className="mt-0.5 text-xs font-semibold text-[#181715]">
          {formatBeds(beds)}
        </p>
      </div>
      <div className="border-x border-[#E6DFD1]">
        <p className="font-mono text-[11px] text-[#8A8377]">CLIMATE</p>
        <p className="mt-0.5 text-xs font-semibold text-[#181715]">
          {climate}
        </p>
      </div>
      <div>
        <p className="font-mono text-[11px] text-[#8A8377]">BATH</p>
        <p className="mt-0.5 text-xs font-semibold text-[#181715]">
          {formatBathrooms(bathrooms)}
        </p>
      </div>
    </div>
  );
}