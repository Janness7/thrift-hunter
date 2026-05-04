import { cn } from "@/lib/utils";

interface TrustDotProps {
  rating: number;
  reviewCount: number;
}

export function TrustDot({ rating, reviewCount }: TrustDotProps) {
  const color =
    rating >= 4.5 && reviewCount >= 5
      ? "bg-trust-high"
      : rating >= 3.5
        ? "bg-trust-mid"
        : "bg-trust-low";

  const label =
    rating >= 4.5 ? "Ověřený prodejce" : rating >= 3.5 ? "OK prodejce" : "Nízké hodnocení";

  return (
    <span
      className="flex items-center gap-1.5 text-[11px] text-text-secondary"
      title={`${label} (${rating.toFixed(1)}/5, ${reviewCount} hodnocení)`}
    >
      <span className={cn("inline-block w-2 h-2 rounded-full flex-shrink-0", color)} />
      {rating.toFixed(1)}
    </span>
  );
}
