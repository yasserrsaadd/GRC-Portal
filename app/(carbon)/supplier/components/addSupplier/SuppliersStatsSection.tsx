// components/SuppliersStatsSection.tsx
"use client";
import { Button } from "@/components/ui/button";
import { memo } from "react";
import { useSuppliersStats } from "../../hooks/useSuppliersStats";
import { StatsRow } from "./StatsRow";
import { StatsRowSkeleton } from "./StatsRowSkeleton";


type SuppliersStatsSectionProps = {
  endpoint?: string; 
};

export const SuppliersStatsSection = memo(function SuppliersStatsSection({
  endpoint = "https://apigetaway-staging.sustaingrc.com/carbon-system/suppliers/",
}: SuppliersStatsSectionProps) {
  const { stats, loading, error, refetch } = useSuppliersStats(endpoint);

  if (loading) return <StatsRowSkeleton />;

  if (error || !stats) {
    return (
      <div className="space-y-3">
        <StatsRow
          stats={{
            totalSuppliers: 0,
            dataReceived: 0,
            estimatedCO2e: 0,
          }}
        />
        <div className="flex items-center gap-2">
          <span className="text-sm text-destructive">Failed to load stats.</span>
          <Button variant="secondary" size="sm" onClick={refetch}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return <StatsRow stats={stats} />;
});
