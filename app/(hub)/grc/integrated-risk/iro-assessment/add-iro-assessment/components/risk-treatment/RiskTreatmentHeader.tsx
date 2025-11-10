"use client";

import { memo } from "react";
import { FiCheckCircle, FiChevronDown, FiChevronUp } from "react-icons/fi";

interface RiskTreatmentHeaderProps {
  isOpen: boolean;
  onToggle: () => void;
}

const RiskTreatmentHeader = memo(function RiskTreatmentHeader({
  isOpen,
  onToggle,
}: RiskTreatmentHeaderProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:px-5"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-emerald-400/60 text-[11px] text-emerald-500">
          <FiCheckCircle className="h-3 w-3" />
        </span>
        <span className="text-sm font-semibold text-foreground">
          Risk Treatment Strategy
        </span>
        <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-medium text-red-500">
          Required
        </span>
      </div>

      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-background text-muted-foreground">
        {isOpen ? <FiChevronUp className="h-4 w-4" /> : <FiChevronDown className="h-4 w-4" />}
      </span>
    </button>
  );
});

export default RiskTreatmentHeader;
