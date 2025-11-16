// Shared types for project components

export interface Project {
  id: number;
  name: string;
  type: string;
  location: string;
  projectCost: string;
  bankFinancing: string;
  subtype: string;
  productionCapacity: string;
  annualGeneration: string;
  capacityFactor: string;
  lifetime: string;
  constructionEmissions: string;
  operationalEmissions: string;
  dataQuality: string;
  region: string;
  phase: string;
  isEditing: boolean;
}

export interface MappedProject {
  id: string;
  name: string;
  projectType: string;
  subType: string;
  financingProvided: number;
  totalProjectCost: number;
  totalCapacity: number;
  annualGeneration: number;
  capacityFactor: number;
  projectLifetime: number;
  constructionEmissions: number;
  operationalEmissions: number;
  dataQuality: number;
  region: string;
  phase: string;
}

export const SUBTYPE_OPTIONS = [
  "solar_pv",
  "wind_onshore",
  "wind_offshore",
  "hydro",
  "geothermal",
  "biomass",
] as const;

export type SubtypeOption = typeof SUBTYPE_OPTIONS[number];