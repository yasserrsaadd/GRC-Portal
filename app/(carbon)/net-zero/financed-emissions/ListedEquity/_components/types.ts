export interface Holding {
  company: string;
  ticker: string;
  value: string;
  emissions: string;
  dataSource: string;
}

export interface SectorData {
  sector: string;
  numberOfHoldings: string;
  totalMarketValue: string;
  avgMarketCap: string;
  subSectorFocus: string;
  dataAvailability: string;
  bondEquityMix: string;
}

export interface Sector {
  id: number;
  sectorData: SectorData;
  holdings: Holding[];
}

export interface AnalysisData {
  total_financed_emissions: number;
  emission_intensity: number;
  carbon_footprint: number;
  weighted_carbon_intensity: number;
}

export interface EmissionSettings {
  primaryDataSource: string;
  reportingYear: string;
  evicAlignment: string;
  missingDataTreatment: string;
}