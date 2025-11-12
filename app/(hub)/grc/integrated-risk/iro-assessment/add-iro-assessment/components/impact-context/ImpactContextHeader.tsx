"use client";

import { memo } from "react";
import { FiChevronDown, FiChevronUp, FiDollarSign } from "react-icons/fi";

interface ImpactContextHeaderProps {
  isOpen: boolean;
  onToggle: () => void;
}

const ImpactContextHeader = memo(function ImpactContextHeader({
  isOpen,
  onToggle,
}: ImpactContextHeaderProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:px-5"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-emerald-400/60 text-[11px] text-emerald-500">
          <FiDollarSign className="h-3 w-3" />
        </span>
        <span className="text-sm font-semibold text-foreground">
          Impact Context
        </span>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
          Optional
        </span>
      </div>

      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-background text-muted-foreground">
        {isOpen ? <FiChevronUp className="h-4 w-4" /> : <FiChevronDown className="h-4 w-4" />}
      </span>
    </button>
  );
});

export default ImpactContextHeader;
