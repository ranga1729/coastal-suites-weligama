export default function HighlightPill({ text }: { text: string }) {
  return (
    <span className="rounded-full border border-[#E6DFD1] bg-white px-3 py-1 text-xs text-[#57534A]">
      {text}
    </span>
  );
}