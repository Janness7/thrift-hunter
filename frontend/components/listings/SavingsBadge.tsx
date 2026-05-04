"use client";

import { formatCzk } from "@/lib/utils";

interface SavingsBadgeProps {
  savingsCzk: number;
  savingsPct: number;
}

export function SavingsBadge({ savingsCzk, savingsPct }: SavingsBadgeProps) {
  return (
    <div
      className="
        inline-flex items-center gap-2
        bg-accent text-accent-fg
        font-syne font-bold text-[13px]
        px-3 py-1.5 rounded-full
        rotate-[-2deg] origin-left
        transition-transform duration-300 ease-spring
        group-hover:rotate-0 group-hover:scale-[1.04]
        select-none
      "
    >
      <span>−{formatCzk(savingsCzk)}</span>
      <span className="opacity-50">·</span>
      <span>{savingsPct.toFixed(0)} % úspora</span>
    </div>
  );
}
