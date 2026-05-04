import { DealTier } from "@/lib/types";
import { cn } from "@/lib/utils";

const TIER_CONFIG: Record<DealTier, { label: string; className: string }> = {
  FIRE: { label: "FIRE", className: "bg-[#FF4500] text-white" },
  GOOD: { label: "DOBRÝ", className: "bg-[#1A3D2E] text-white" },
  FAIR: { label: "SLUŠNÝ", className: "bg-[#D1D5DB] text-[#374151]" },
  SKIP: { label: "", className: "" },
};

interface TierBadgeProps {
  tier: DealTier;
}

export function TierBadge({ tier }: TierBadgeProps) {
  const config = TIER_CONFIG[tier];
  if (!config.label) return null;
  return (
    <span
      className={cn(
        "inline-block px-2 py-0.5 rounded text-[10px] font-syne font-bold tracking-wide uppercase",
        config.className
      )}
    >
      {config.label}
    </span>
  );
}
