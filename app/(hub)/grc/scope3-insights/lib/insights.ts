// insights.ts (merged single file)

import { apiGet } from "./axios";

/** ===== Types ===== */

export type KPIData = {
  totalScope3: number;
  primaryCoveragePct: number;
  avgAiConfidencePct: number;
  activeCategories: number;
};

export type PriorityType = "danger" | "success";

export type PriorityAction = {
  id: string;
  type: PriorityType;
  label: string;
};

export type DataQuality = {
  suppliersWithActual: number;
  suppliersWithAI: number;
  priorityActions: PriorityAction[];
};

export type CategoryRow = {
  name: string;
  emissions: number;
  sharePct: number; 
  suppliers: number;
};

export type RegionalEmissionsItem = {
  region: string;
  suppliersCount: number;
  emissions: number;
};

export type GridIntensityItem = {
  region: string;
  factor: number; 
};

export type RegionalAnalysis = {
  emissionsByRegion: RegionalEmissionsItem[];
  gridIntensity: GridIntensityItem[];
};

export type PrioritySupplierRow = {
  name: string;
  emissions: number;
  dataType: "AI Est." | "Primary";
  annualSpend: number | null;
  action: string;
};

export type Recommendations = {
  immediate: { id: string; label: string }[];
  strategic?: { id: string; label: string }[];
};

export type DashboardData = {
  kpis: KPIData;
  dataQuality: DataQuality;
  categories: CategoryRow[];
  regional: RegionalAnalysis;
  prioritySuppliers: PrioritySupplierRow[];
  recommendations: Recommendations;
};

/** ===== API raw types ===== */

type RawInsights = {
  active_categories: number;
  avg_ai_confidence: string | number;
  data_coverage: number | string;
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
    percent_of_total: number | string;
    suppliers_count: number;
  }>;
  top_emission_regions: Array<{
    emission: number;
    percent_of_total: number | string;
    region: string;
    suppliers_count: number;
  }>;
  total_emissions: number;
};

type ApiResponse = {
  data: RawInsights;
  message?: string;
};

/** ===== Helpers ===== */

function toIntPercent0_100(x: number | string | undefined | null): number {
  if (x === undefined || x === null) return 0;
  const cleaned =
    typeof x === "string" ? x.replace("%", "").trim() : x;
  const n = typeof cleaned === "string" ? Number(cleaned) : cleaned;
  if (!Number.isFinite(n)) return 0;
  const val = n <= 1 ? n * 100 : n; // treat <=1 as ratio
  return Math.round(val);
}

function toDataType(emission_type?: string): "AI Est." | "Primary" {
  return emission_type?.toLowerCase() === "ai" ? "AI Est." : "Primary";
}

/** Approx/fallback grid intensity factors (kgCO₂/kWh). */
const GRID_INTENSITY_DEFAULT = 450;
const GRID_INTENSITY_FACTORS: Record<string, number> = {
  // Regions
  "europe": 250,
  "mena": 480,
  "middle east": 480,
  "asia": 550,
  "north america": 400,
  "south america": 300,
  "africa": 520,
  "oceania": 420,
  // Countries
  "egypt": 500,
  "saudi arabia": 600,
  "uae": 430,
  "qatar": 520,
  "oman": 520,
  "bahrain": 520,
  "kuwait": 600,
  "germany": 300,
  "france": 80,
  "uk": 200,
  "usa": 400,
  "canada": 150,
  "china": 600,
  "india": 700,
  "japan": 450,
  "australia": 600,
  "brazil": 100,
};

function resolveGridIntensityFactor(regionRaw: string | undefined): number {
  if (!regionRaw) return GRID_INTENSITY_DEFAULT;
  const key = regionRaw.trim().toLowerCase();

  if (GRID_INTENSITY_FACTORS[key] != null) {
    return GRID_INTENSITY_FACTORS[key];
  }

  for (const k of Object.keys(GRID_INTENSITY_FACTORS)) {
    if (key.includes(k)) return GRID_INTENSITY_FACTORS[k];
  }

  return GRID_INTENSITY_DEFAULT;
}

/** ===== Mapping ===== */

function mapToDashboard(raw: RawInsights): DashboardData {
  const avgAiPct = toIntPercent0_100(raw.avg_ai_confidence);
  const primaryCoveragePct = toIntPercent0_100(raw.data_coverage);

  const priorityActions: PriorityAction[] =
    (raw.priority_actions ?? []).map((p, i) => ({
      id: `priority-${i}`,
      type: p.level === "High" ? "danger" : "success",
      label: p.actions,
    }));

  const categories =
    (raw.top_emission_categories ?? []).map((c) => ({
      name: c.category,
      emissions: c.emission,
      sharePct: toIntPercent0_100(c.percent_of_total),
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
      factor: resolveGridIntensityFactor(r.region),
    })) ?? [];

  const prioritySuppliers =
    (raw.priority_suppliers ?? []).map((s) => ({
      name: s.name,
      emissions: s.emission_value ?? 0,
      dataType: toDataType(s.emission_type),
      annualSpend: null,
      action: "Engage for data",
    })) ?? [];

  const recommendationsImmediate =
    (raw.immediate_actions ?? []).map((txt, i) => ({
      id: `immediate-${i}`,
      label: txt,
    })) ?? [];

  const recommendationsStrategic =
    (raw.strategic_initiatives ?? []).map((txt, i) => ({
      id: `strategic-${i}`,
      label: txt,
    })) ?? [];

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

/** ===== Fetcher ===== */

export async function fetchInsights(config?: {
  signal?: AbortSignal;
}): Promise<DashboardData> {
  const payload = await apiGet<ApiResponse>("/suppliers/insights", config ?? {});
  return mapToDashboard(payload.data);
}
