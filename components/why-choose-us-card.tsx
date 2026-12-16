import type { LucideIcon } from "lucide-react";

type WhyChooseUsCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function WhyChooseUsCard({
  icon: Icon,
  title,
  description,
}: WhyChooseUsCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-(--border-hairline) bg-(--bg-surface) p-4 transition-colors duration-200 hover:border-(--accent-primary)/35 sm:p-5">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-(--accent-botanical-bg) text-(--accent-botanical) ring-1 ring-(--border-hairline)">
        <Icon className="size-4.5" aria-hidden="true" strokeWidth={1.75} />
      </span>
      <div className="min-w-0">
        <h3 className="text-sm font-semibold tracking-tight text-(--text-primary) sm:text-[15px] text-justify">
          {title}
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-(--text-secondary) sm:text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}
