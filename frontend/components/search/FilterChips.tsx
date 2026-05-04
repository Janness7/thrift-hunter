"use client";

import { cn } from "@/lib/utils";

interface FilterOption {
  label: string;
  value: string;
}

interface FilterChipsProps {
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
}

export function FilterChips({ label, options, value, onChange }: FilterChipsProps) {
  return (
    <div className="flex items-center gap-2 min-w-0">
      <span className="text-[11px] font-sans font-medium text-text-muted uppercase tracking-wide flex-shrink-0">
        {label}
      </span>
      <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              "flex-shrink-0 px-3 py-1 rounded-full text-[12px] font-sans font-medium",
              "transition-all duration-200 ease-spring",
              "border",
              value === opt.value
                ? "bg-primary border-primary text-white"
                : "bg-white border-[#E5E7EB] text-text-secondary hover:border-primary hover:text-primary"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// Pre-configured chip groups used on results page
export const MARKET_OPTIONS: FilterOption[] = [
  { label: "Vše", value: "ALL" },
  { label: "🇨🇿 CZ", value: "CZ" },
  { label: "🇵🇱 PL", value: "PL" },
  { label: "🇸🇰 SK", value: "SK" },
];

export const SAVINGS_OPTIONS: FilterOption[] = [
  { label: "Vše", value: "0" },
  { label: "> 20 %", value: "20" },
  { label: "> 40 %", value: "40" },
  { label: "> 60 %", value: "60" },
];

export const SORT_OPTIONS: FilterOption[] = [
  { label: "Největší sleva", value: "savings_pct" },
  { label: "Nejnižší cena", value: "price_asc" },
  { label: "Nejnovější", value: "newest" },
];
