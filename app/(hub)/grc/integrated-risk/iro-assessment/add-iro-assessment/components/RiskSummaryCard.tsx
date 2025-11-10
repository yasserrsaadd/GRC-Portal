
"use client";


import { cn } from "@/lib/utils";
import { memo, type ReactNode } from "react";
import { RiskLevel, RiskPalette } from "../risk-utils";

export type RiskSummaryVariant = "inherent" | "residual";

interface RiskSummaryCardProps {
  title: string;
  subtitle: string;
  score: number;
  level: RiskLevel;
  palette: RiskPalette;
  variant: RiskSummaryVariant;
  extra?: ReactNode;
}

const RiskSummaryCard = memo(function RiskSummaryCard({
  title,
  subtitle,
  score,
  level,
  palette,
  variant,
  extra,
}: RiskSummaryCardProps) {
  const isInherent = variant === "inherent";

  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-xl border p-4 transition-colors",
        palette.cardBg,
        palette.cardBorder
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between text-xs font-medium",
          isInherent ? "text-sky-900/80" : "text-amber-900/80"
        )}
      >
        <span>{title}</span>
        <span>{subtitle}</span>
      </div>

      <div className="flex items-baseline justify-between">
        <span className={cn("text-4xl font-semibold tracking-tight", palette.numberText)}>
          {score}
        </span>
        <span
          className={cn(
            "rounded-full px-3 py-1 text-xs font-semibold shadow-sm",
            palette.badgeBg,
            palette.badgeText
          )}
        >
          {level}
        </span>
      </div>

      {extra && <div className="mt-2">{extra}</div>}
    </div>
  );
});

export default RiskSummaryCard;
