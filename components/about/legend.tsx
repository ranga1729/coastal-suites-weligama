export default function Legend() {
    return (
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 text-xs text-[#57534A]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm border border-[#F2B84B] bg-[#FDF4DC]" />
            Selected Suite
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-4 rounded-xs bg-[#3E6359]" />
            Door Window / Entrance
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-1.5 rounded-xs bg-[#181715]" />
            Solid Wall
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#8A8377]">
          TAP OR HOVER ROOMS TO INSPECT
        </span>
      </div>
    )
}