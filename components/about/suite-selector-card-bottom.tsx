import Link from "next/link";

export default function SuiteSelectorCardBottom() {
  return (
    <div className="mt-6 flex flex-col gap-3 border-t border-(--border-hairline) pt-4 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-xs text-(--text-secondary)">Pay at property</span>
      <Link
        href="/#plan-your-stay"
        className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-(--accent-primary) px-5 py-2.5 text-xs font-semibold text-(--text-primary) transition-colors hover:bg-(--accent-hover) sm:w-auto"
      >
        Check dates &amp; availability &rarr;
      </Link>
    </div>
  );
}
