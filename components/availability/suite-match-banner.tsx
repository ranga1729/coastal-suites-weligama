import { format, parseISO } from "date-fns";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { SuiteMatchBannerProps } from "@/types/availability";

export default function SuiteMatchBanner({
  suiteInfo,
  evaluation,
}: SuiteMatchBannerProps) {
  const isAvailable = evaluation.isAvailable;

  return (
    <div
      className={`mb-5 rounded-xl border p-3.5 text-xs ${
        isAvailable
          ? "border-(--status-success-border) bg-(--accent-botanical-bg) text-(--status-success-text-strong)"
          : "border-(--status-danger-border) bg-(--status-danger-bg) text-(--status-danger-text-strong)"
      }`}
    >
      <div className="flex items-start gap-2.5">
        {isAvailable ? (
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-(--accent-botanical)" />
        ) : (
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-(--status-danger-text)" />
        )}
        <div>
          <p className="font-semibold">
            {isAvailable
              ? `${suiteInfo.code} is completely open for your ${evaluation.totalNightsCount}-night stay`
              : `${evaluation.conflictingDates.length} of ${evaluation.totalNightsCount} nights unavailable`}
          </p>
          {!isAvailable && evaluation.conflictingDates.length > 0 && (
            <p className="mt-1 opacity-90">
              Booked on:{" "}
              {evaluation.conflictingDates
                .slice(0, 4)
                .map((date) => format(parseISO(date), "MMM d"))
                .join(", ")}
              {evaluation.conflictingDates.length > 4
                ? ` +${evaluation.conflictingDates.length - 4} more`
                : ""}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
