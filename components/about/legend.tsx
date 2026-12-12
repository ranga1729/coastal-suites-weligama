export default function Legend() {
  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-(--text-secondary) sm:px-2">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm border border-(--accent-primary) bg-(--accent-tint)" />
          Selected suite
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-4 rounded-xs bg-(--accent-botanical)" />
          Door window / entrance
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-1.5 rounded-xs bg-(--text-primary)" />
          Solid wall
        </span>
      </div>
      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-(--text-muted)">
        <span className="sm:hidden">Tap a room to inspect</span>
        <span className="hidden sm:inline">Tap or hover rooms to inspect</span>
      </span>
    </div>
  );
}
