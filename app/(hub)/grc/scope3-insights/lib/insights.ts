
import { apiGet } from "./axios";



type RawInsights = {
    active_categories: number;
    avg_ai_confidence: string;
    data_coverage: number;
    immediate_actions: string[];
    priority_actions: Array<{
        actions: string;
        level: "High" | "Medium" | "Low";
    }>;
    priority_suppliers: Array<{
        category?: string;
        email?: string;
        emission_type?: "ai" | "primary";
        emission_value?: number;
        id: string;
        name: string;
        region?: string;
    }>;
    strategic_initiatives: string[];
    supplier_actual_emission_count: number;
    supplier_ai_emission_count: number;
    top_emission_categories: Array<{
        category: string;
        emission: number;
        percent_of_total: number;
        suppliers_count: number;
    }>;
    top_emission_regions: Array<{
        emission: number;
        percent_of_total: number;
        region: string;
        suppliers_count: number;
    }>;
    total_emissions: number;
};

type ApiResponse = {
    data: RawInsights;
    message?: string;
};



export type PriorityType = "danger" | "success";
export type PriorityAction = { id: string; type: PriorityType; label: string };

export type DashboardData = {
    kpis: {
        totalScope3: number;
        primaryCoveragePct: number; // %
        avgAiConfidencePct: number; // %
        activeCategories: number;
    };
    dataQuality: {
        suppliersWithActual: number;
        suppliersWithAI: number;
        priorityActions: PriorityAction[];
    };
    categories: Array<{
        name: string;
        emissions: number;
        sharePct: number;
        suppliers: number;
    }>;
    regional: {
        emissionsByRegion: Array<{
            region: string;
            suppliersCount: number;
            emissions: number;
        }>;
        gridIntensity: Array<{
            region: string;
            factor: number;
        }>;
    };
    prioritySuppliers: Array<{
        name: string;
        emissions: number;
        dataType: "AI Est." | "Primary";
        annualSpend: number | null;
        action: string;
    }>;
    recommendations: {
        immediate: Array<{ id: string; label: string }>;
        strategic: Array<{ id: string; label: string }>;
    };
};



function toIntPercent0_100(x: number | string | undefined | null): number {
    const n = typeof x === "string" ? Number(x) : x ?? 0;
    return Math.round(Number(n));
}


function toDataType(emission_type?: string): "AI Est." | "Primary" {
    return emission_type?.toLowerCase() === "ai" ? "AI Est." : "Primary";
}


function mapToDashboard(raw: RawInsights): DashboardData {
    const avgAiPct = toIntPercent0_100(raw.avg_ai_confidence);
    const primaryCoveragePct = Math.round((raw.data_coverage ?? 0) * 100);

    const priorityActions: PriorityAction[] = (raw.priority_actions ?? []).map((p, i) => ({
        id: `priority-${i}`,
        type: p.level === "High" ? "danger" : "success",
        label: p.actions,
    }));

    const categories =
        (raw.top_emission_categories ?? []).map((c) => ({
            name: c.category,
            emissions: c.emission,
            sharePct: c.percent_of_total,
            suppliers: c.suppliers_count,
        })) ?? [];

    const emissionsByRegion =
        (raw.top_emission_regions ?? []).map((r) => ({
            region: r.region,
            suppliersCount: r.suppliers_count,
            emissions: r.emission,
        })) ?? [];

    const gridIntensity =
        (raw.top_emission_regions ?? []).map((r) => ({
            region: r.region,
            factor: Math.round((r.percent_of_total ?? 0) * 100) / 100 || 0.5,
        })) ?? [];

    const prioritySuppliers =
        (raw.priority_suppliers ?? []).map((s) => {
            const dataType: "AI Est." | "Primary" = toDataType(s.emission_type);
            return {
                name: s.name,
                emissions: s.emission_value ?? 0,
                dataType,
                annualSpend: null,
                action: "Engage for data",
            };
        }) ?? [];

    const recommendationsImmediate =
        (raw.immediate_actions ?? []).map((txt, i) => ({ id: `immediate-${i}`, label: txt })) ?? [];

    const recommendationsStrategic =
        (raw.strategic_initiatives ?? []).map((txt, i) => ({ id: `strategic-${i}`, label: txt })) ?? [];

    return {
        kpis: {
            totalScope3: raw.total_emissions ?? 0,
            primaryCoveragePct,
            avgAiConfidencePct: avgAiPct,
            activeCategories: raw.active_categories ?? 0,
        },
        dataQuality: {
            suppliersWithActual: raw.supplier_actual_emission_count ?? 0,
            suppliersWithAI: raw.supplier_ai_emission_count ?? 0,
            priorityActions,
        },
        categories,
        regional: {
            emissionsByRegion,
            gridIntensity,
        },
        prioritySuppliers,
        recommendations: {
            immediate: recommendationsImmediate,
            strategic: recommendationsStrategic,
        },
    };
}


export async function fetchInsights(config?: { signal?: AbortSignal }): Promise<DashboardData> {
    const payload = await apiGet<ApiResponse>("/suppliers/insights", config ?? {});
    return mapToDashboard(payload.data);
}
