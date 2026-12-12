export default function FullVillaInspectorCard() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-(--accent-tint) px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-(--text-primary)">
          Entire property buyout
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-(--accent-botanical)">
          3 private suites
        </span>
      </div>

      <h4 className="mt-4 font-serif text-2xl font-medium text-(--text-primary)">
        Full villa &mdash; all 3 suites
      </h4>
      <p className="mt-1 text-sm leading-relaxed text-(--text-secondary)">
        Ideal for groups of friends or families wanting exclusive use of all
        three independent suites, the shared garden, and both outdoor
        mini-kitchens.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3 border-y border-(--border-hairline) py-4 text-left min-[390px]:grid-cols-3 min-[390px]:gap-2.5 min-[390px]:text-center">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-(--text-muted)">Capacity</p>
          <p className="mt-1 text-sm font-semibold text-(--text-primary)">
            Up to 6 guests
          </p>
        </div>
        <div className="min-[390px]:border-x min-[390px]:border-(--border-hairline) min-[390px]:px-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-(--text-muted)">Sleeping</p>
          <p className="mt-1 text-sm font-semibold text-(--text-primary)">
            3 king beds
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-(--text-muted)">Baths</p>
          <p className="mt-1 text-sm font-semibold text-(--text-primary)">
            3 en-suites
          </p>
        </div>
      </div>

      <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-(--text-secondary)">
        <li className="flex items-start gap-2">
          <span className="mt-0.5 font-bold text-(--accent-botanical)" aria-hidden="true">
            &#10003;
          </span>
          <span>
            Includes{" "}
            <strong className="font-medium text-(--text-primary)">
              2 outdoor mini-kitchens in the garden
            </strong>{" "}
            (paired with Suites 01 &amp; 03) plus the{" "}
            <strong className="font-medium text-(--text-primary)">
              22 sqm center suite
            </strong>{" "}
            (Suite 02).
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="mt-0.5 font-bold text-(--accent-botanical)" aria-hidden="true">
            &#10003;
          </span>
          <span>
            Each suite has a private front entrance door and a rear door window
            opening to the garden.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="mt-0.5 font-bold text-(--accent-botanical)" aria-hidden="true">
            &#10003;
          </span>
          <span>500m flat walk to Weligama Beach surf breaks and cafes.</span>
        </li>
      </ul>
    </div>
  );
}
