// components/SuppliersStatsSection.tsx
"use client";
import { memo } from "react";
import { Button } from "@/components/ui/button";
import { useSuppliersStats } from "../../hooks/useSuppliersStats";
import { StatsRow } from "./StatsRow";
import { StatsRowSkeleton } from "./StatsRowSkeleton";

type SuppliersStatsSectionProps = {
  endpoint?: string;
};

export const SuppliersStatsSection = memo(function SuppliersStatsSection({
  endpoint = "suppliers/",
}: SuppliersStatsSectionProps) {
  const { stats, loading, error, refetch } = useSuppliersStats(endpoint);

  if (loading) return <StatsRowSkeleton />;

  if (error || !stats) {
    const errorMessage =
      error && typeof error === "object" && "message" in error
        ? String((error as any).message)
        : null;

    return (
      <div className="space-y-3">
        <StatsRow
          stats={{
            totalSuppliers: 0,
            dataReceived: 0,
            estimatedCO2e: 0,
          }}
        />

        <div
          className="flex items-center gap-2"
          role="alert"
          aria-live="polite"
        >
          <span className="text-sm text-destructive">
            Stats unavailable, please try again
            {errorMessage ? ` — ${errorMessage}` : "."}
          </span>
          <Button variant="secondary" size="sm" onClick={refetch}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return <StatsRow stats={stats} />;
});
