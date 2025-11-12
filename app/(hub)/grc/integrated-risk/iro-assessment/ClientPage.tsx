
"use client";

import { memo, useMemo } from "react";
import RiskHeatmap from "./components/RiskHeatmap";
import RiskTable from "./components/RiskTable";
import RiskSummaryCards from "./components/SummaryCards";
import { useRiskStore } from "./store";

const ClientPage = memo(function RiskDashboard() {
    const risks = useRiskStore((s) => s.risks);
    const heatmap = useRiskStore((s) => s.heatmap);
    const selectedCellId = useRiskStore((s) => s.selectedCellId);
    const appetiteFilter = useRiskStore((s) => s.appetiteFilter);
    const setSelectedCellId = useRiskStore((s) => s.setSelectedCellId);
    const setAppetiteFilter = useRiskStore((s) => s.setAppetiteFilter);

    const filteredRisks = useMemo(() => {
        return risks.filter((risk) => {
            if (appetiteFilter !== "all" && risk.appetite !== appetiteFilter) {
                return false;
            }

            if (!selectedCellId) return true;

            const cell = heatmap.find((c) => c.id === selectedCellId);
            if (!cell) return true;

            return risk.likelihood === cell.likelihood && risk.impact === cell.impact;
        });
    }, [risks, appetiteFilter, selectedCellId, heatmap]);





    return (
        <div className="min-h-screen bg-muted/40 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl space-y-6">
                <RiskSummaryCards
                    totalRisks={47}
                    criticalRisks={8}
                    outsideAppetite={12}
                    overdueReviews={5}
                />

                <div className="rounded-xl bg-background p-6 shadow-sm">
                    <RiskHeatmap
                        heatmap={heatmap}
                        selectedCellId={selectedCellId}
                        onCellClick={setSelectedCellId}
                    />
                </div>

                <div className="rounded-xl bg-background p-6 shadow-sm space-y-4">
                    <RiskTable />
 
                </div>
            </div>
        </div>
    );
});

export default ClientPage;
