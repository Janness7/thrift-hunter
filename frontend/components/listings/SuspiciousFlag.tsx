import { AlertTriangle } from "lucide-react";

interface SuspiciousFlagProps {
  reason: string | null;
}

export function SuspiciousFlag({ reason }: SuspiciousFlagProps) {
  return (
    <span
      className="flex items-center gap-1 text-danger text-[11px] font-medium"
      title={reason || "Podezřelý inzerát"}
    >
      <AlertTriangle size={11} strokeWidth={2} />
      Podezřelý
    </span>
  );
}
