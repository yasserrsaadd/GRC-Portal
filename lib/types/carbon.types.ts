export interface ICarbonChartData {
  location_emissions: Array<{ location: string; percent: number; total_emissions: number }>;
  netzero_overview: {
    difference: number;
    effect: string;
    percent: number;
    total_emissions_current_month: number;
    total_emissions_last_month: number;
  };
  scope_emissions: Array<{ percent: number; scope: string; total_emissions: number }>;
  sources_breakdown: Array<{
    asset: string;
    monthly_emissions: { percent: number; total_emissions: number };
    percent: number;
    total_emissions: number;
  }>;
}

export interface ICustomFactor {
  activity: Record<string, string>;
  eFactors: Record<string, string>;
  uom: Record<string, string>;
  emissionSourceId?: number;
}

export interface ICompanyAsset {
  assetName: string;
}

export interface IDatasetItem {
  customFactor: ICustomFactor;
  companyAsset: ICompanyAsset;
  companyAssetId?: string;
  reportingYear: number;
  dataset: string;
  quantity: Record<string, string | number>;
  fromDate?: string;
  toDate?: string;
  calculatedCarbonFactors?: {
    Total_Emissions: number;
  };
}

export interface IDataset {
  companyId: number;
  id: number;
  inputType: 'manual' | 'batch';
  items: IDatasetItem[];
  reviewDate: string | null;
  reviewState: boolean | null;
  reviewedBy: string | null;
  uploadFileLinks: {
    evidence?: Record<string, string>;
    template?: Record<string, string>;
  };
  uploadedDT: string;
  uploadedUserId: number;
  userType: 'client' | 'admin';
}

export interface IPagination {
  has_next: boolean;
  has_prev: boolean;
  page: number;
  pages: number;
  per_page: number;
  total: number;
}

export interface ICollectedData {
  datasets: IDataset[];
  pagination: IPagination;
}

export type ReviewState = 'Pending' | 'Accepted' | 'Rejected';

export interface IAssetType {
  id: number;
  asset: string;
}
export interface IAnomaly {
  anomalies_datasets: {
    companyId: number;
    id: number;
    inputType: 'manual' | 'batch';
    items: IDatasetItem[];
    reviewDate: string | null;
    reviewState: boolean | null;
    reviewedBy: string | null;
    uploadFileLinks: {
      evidence?: Record<string, string>;
      template?: Record<string, string>;
    };
    uploadedDT: string;
    uploadedUserId: number;
    userType: 'client' | 'admin';
  };
  average: number;
  max: number;
  min: number;
}
