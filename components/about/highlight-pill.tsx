export default function HighlightPill({ text }: { text: string }) {
  return (
    <span className="rounded-full border border-(--border-hairline) bg-(--bg-surface) px-3 py-1 text-xs leading-snug text-(--text-secondary)">
      {text}
    </span>
  );
}
