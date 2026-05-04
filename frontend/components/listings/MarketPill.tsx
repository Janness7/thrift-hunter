import { Market } from "@/lib/types";

const FLAGS: Record<Market, string> = { CZ: "🇨🇿", PL: "🇵🇱", SK: "🇸🇰" };

interface MarketPillProps {
  market: Market;
}

export function MarketPill({ market }: MarketPillProps) {
  return (
    <span className="inline-flex items-center gap-1 bg-[#F3F4F6] text-[#374151] text-[11px] font-medium px-2 py-0.5 rounded-full">
      <span>{FLAGS[market]}</span>
      {market}
    </span>
  );
}
