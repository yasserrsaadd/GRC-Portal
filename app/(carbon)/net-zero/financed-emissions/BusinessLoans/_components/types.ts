export interface Sector {
  id: number;
  name: string;
  collapsed: boolean;
  borrowers: string;
  outstanding: string;
  avgAssets: string;
  subSector: string;
  revenueSize: string;
  dataSource: string;
  emissionFactorSource: string;
  scope1and2: number;
  scope3: number;
}

export interface LargeBorrower {
  id: number;
  companyName: string;
  outstandingLoan: string;
  totalAssets: string;
  annualEmissions: string;
  isEditing: boolean;
}

export interface AnalysisData {
  totalBorrowers?: number;
  outstandingLoans?: number;
  industrySectors?: number;
  avgDataQuality?: string;
  total_financed_emissions: number;
  emission_intensity?: number;
  portfolio_coverage?: number;
  weighted_data_quality?: number;
  sector_breakdown?: Array<{
    name: string;
    borrower_count: number;
    outstanding_amount: number;
    emissions: number;
    percentage_of_total?: number;
  }>;
  methodology_notes?: string[];
}