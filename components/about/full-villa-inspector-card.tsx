export default function FullVillaInspectorCard() {
    return (
      <div>
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#FDF4DC] px-3 py-1 font-mono text-xs font-semibold text-[#181715]">
            ENTIRE PROPERTY BUYOUT
          </span>
          <span className="font-mono text-xs text-[#3E6359]">
            3 PRIVATE SUITES
          </span>
        </div>

        <h4 className="mt-4 text-2xl font-medium text-[#181715]">
          Full Villa — All 3 Suites
        </h4>
        <p className="mt-1 text-sm text-[#57534A]">
          Ideal for groups of friends or families wanting exclusive use
          of all three independent suites, the shared garden, and both
          outdoor mini-kitchens.
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2.5 border-y border-[#E6DFD1] py-4 text-center">
          <div>
            <p className="font-mono text-xs text-[#8A8377]">CAPACITY</p>
            <p className="mt-1 text-sm font-semibold text-[#181715]">
              Up to 6 Guests
            </p>
          </div>
          <div className="border-x border-[#E6DFD1]">
            <p className="font-mono text-xs text-[#8A8377]">SLEEPING</p>
            <p className="mt-1 text-sm font-semibold text-[#181715]">
              3 King Beds
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#8A8377]">BATHS</p>
            <p className="mt-1 text-sm font-semibold text-[#181715]">
              3 En-Suites
            </p>
          </div>
        </div>

        <ul className="mt-5 space-y-2.5 text-sm text-[#57534A]">
          <li className="flex items-start gap-2">
            <span className="text-[#3E6359] font-bold">✓</span>
            <span>
              Includes{" "}
              <strong className="text-[#181715]">
                2 outdoor mini-kitchens in the garden
              </strong>{" "}
              (paired with Suites 01 &amp; 03) plus the{" "}
              <strong className="text-[#181715]">
                22 sqm center suite
              </strong>{" "}
              (Suite 02).
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#3E6359] font-bold">✓</span>
            <span>
              Each suite has a private front entrance door and a rear Door
              Window opening to the garden.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#3E6359] font-bold">✓</span>
            <span>
              500m flat walk to Weligama Beach surf breaks and cafes.
            </span>
          </li>
        </ul>
      </div>
    )
}