import { VILLA_SUITES } from "@/data/data";

type Suite = (typeof VILLA_SUITES)[number];

interface CancellationPolicyProps {
  policy: Suite["cancellationPolicy"];
  className?: string;
}

export default function CancellationPolicyNote({
  policy,
  className = "mt-4",
}: CancellationPolicyProps) {
  if (!policy) {
    return null;
  }

  return (
    <p className={`text-xs leading-relaxed text-(--text-secondary) ${className}`}>
      <span className="font-medium text-(--text-primary)">Cancellation policy:</span>{" "}
      {policy.description || "No cancellation policy available."}
    </p>
  );
}
