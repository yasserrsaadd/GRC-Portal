"use client";

import { ActionableRecommendations } from "./components/ActionableRecommendations";
import { DataQualityCard } from "./components/DataQualityCard";
import { EmissionsByCategoryTable } from "./components/EmissionsByCategoryTable";
import { KpiRow } from "./components/KpiRow";
import { PrioritySuppliersTable } from "./components/PrioritySuppliersTable";
import { RegionalAnalysisCard } from "./components/RegionalAnalysisCard";
import { StrategicInitiatives } from "./components/StrategicInitiatives";
import { useInsights } from "./hooks/useInsights";
import { FALLBACK } from "./lib/datafallback";
import type { DashboardData } from "./lib/insights";



export default function ClientInsightsReportPage() {
    const { data, isLoading, isError } = useInsights({
        staleTime: 60_000,
        fetchOnMount: true,
        refreshOnFocus: true,
        refreshOnVisibility: true,
    });

    const effective = (data ? (data as DashboardData) : FALLBACK);
    return (
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 border border-strong rounded-md">
            <KpiRow data={effective.kpis} />
            <DataQualityCard data={effective.dataQuality} />
            <EmissionsByCategoryTable rows={effective.categories} />
            <RegionalAnalysisCard data={effective.regional} />
            <PrioritySuppliersTable rows={effective.prioritySuppliers} />
            <ActionableRecommendations data={effective.recommendations} />
            <StrategicInitiatives data={effective.recommendations} />

            <div className="text-xs text-muted-foreground mt-2">
                {isLoading
                    ? "Loading insights…"
                    : isError
                        ? "Failed to load latest insights — showing fallback."
                        : null}
            </div>
        </main>
    );
}
