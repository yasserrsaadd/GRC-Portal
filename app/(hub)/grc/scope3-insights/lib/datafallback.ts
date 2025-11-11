
import type { DashboardData } from "./insights";


export const FALLBACK: Readonly<DashboardData> = Object.freeze({
  kpis: {
    totalScope3: 58996.8,
    primaryCoveragePct: 80,     
    avgAiConfidencePct: 85,
    activeCategories: 2,
  },
  dataQuality: {
    suppliersWithActual: 1,
    suppliersWithAI: 2,
    priorityActions: [
      { id: "increase-primary", type: "danger", label: "Increase primary data collection to improve accuracy" },
      { id: "continue-expanding", type: "success", label: "Continue expanding supplier data collection" },
    ],
  },
  categories: [
    { name: "test", emissions: 58500.0, sharePct: 99.2, suppliers: 2 },
    { name: "cars", emissions: 496.8,  sharePct: 0.85, suppliers: 1 }, // 0.85% (قيمة صغيرة لكنها ضمن 0–100)
  ],
  regional: {
    emissionsByRegion: [
      { region: "Benin", suppliersCount: 1, emissions: 31000 },
      { region: "EG",    suppliersCount: 1, emissions: 27500 },
      { region: "Aruba", suppliersCount: 1, emissions: 496.8 },
    ],
    gridIntensity: [
      { region: "Aruba",   factor: 0.85 },
      { region: "CN",      factor: 0.644 },
      { region: "Benin",   factor: 0.62 },
      { region: "EG",      factor: 0.595 },
      { region: "US",      factor: 0.386 },
      { region: "GB",      factor: 0.233 },
      { region: "Albania", factor: 0.05 },
    ],
  },
  prioritySuppliers: [
    { name: "test", emissions: 31000.0, dataType: "AI Est.", annualSpend: null, action: "Engage for data" },
    { name: "User", emissions: 27500.0, dataType: "AI Est.", annualSpend: null, action: "Engage for data" },
    { name: "HADY", emissions:   496.8, dataType: "Primary", annualSpend: null, action: "Monitor trends" },
  ],
  recommendations: {
    immediate: [
      { id: "rec-1", label: "Prioritize data collection from top 5 emitting suppliers" },
      { id: "rec-2", label: "Focus engagement on suppliers with AI estimates above 100 tCO₂e" },
      { id: "rec-3", label: "Request emission reduction commitments from priority suppliers" },
    ],
    strategic: [
      { id: "s-1", label: "Develop supplier sustainability scorecards" },
      { id: "s-2", label: "Integrate emissions data into procurement decisions" },
      { id: "s-3", label: "Set category-specific emission reduction targets" },
    ],
  },
});
