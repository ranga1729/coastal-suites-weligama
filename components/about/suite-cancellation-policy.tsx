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
    <p className={`text-xs leading-relaxed text-[#57534A] ${className}`}>
      <span>
        Cancellation Policy:{" "}
        {policy.description || "No cancellation policy available."}
      </span>
    </p>
  );
}