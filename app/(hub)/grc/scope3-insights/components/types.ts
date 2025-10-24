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

