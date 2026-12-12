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
        `${bed.quantity} ${bed.type} ${bed.quantity > 1 ? "beds" : "bed"}`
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
      className={`grid grid-cols-1 gap-3 border-y border-(--border-hairline) py-3.5 text-left min-[390px]:grid-cols-3 min-[390px]:gap-2 min-[390px]:text-center ${className}`}
    >
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-(--text-muted)">Bed</p>
        <p className="mt-0.5 text-xs font-semibold leading-relaxed text-(--text-primary)">
          {formatBeds(beds)}
        </p>
      </div>
      <div className="min-[390px]:border-x min-[390px]:border-(--border-hairline) min-[390px]:px-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-(--text-muted)">Climate</p>
        <p className="mt-0.5 text-xs font-semibold leading-relaxed text-(--text-primary)">
          {climate}
        </p>
      </div>
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-(--text-muted)">Bath</p>
        <p className="mt-0.5 text-xs font-semibold leading-relaxed text-(--text-primary)">
          {formatBathrooms(bathrooms)}
        </p>
      </div>
    </div>
  );
}
