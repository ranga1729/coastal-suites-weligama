import Link from "next/link";

export default function SuiteSelectorCardBottom() {
    return (
      <div className="mt-6 pt-4 border-t border-[#E6DFD1] flex items-center justify-between gap-3">
        <span className="text-xs text-[#57534A]">
          Pay at property
        </span>
        <Link
          href="/contact"
          className="shrink-0 rounded-full bg-[#F2B84B] px-5 py-2.5 text-xs font-semibold text-[#181715] transition-colors hover:bg-[#D99B26]"
        >
          Check Dates →
        </Link>
      </div>
    )
}