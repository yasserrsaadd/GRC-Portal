interface EmissionsBreakdownViewProps {
  target?: string;
  loading: boolean; 
  totalEmissions?: any;
  totalEmissionsValue: number;
}

interface EmissionBreakdownData {
  assets_emissions?: any[];
  scopes_emissions?: any[];
  countries_emissions?: any[];
  sites_emissions?: any[];
  tier2_emissions?: any[];
}

interface TabItem {
  value: string;
  label: string;
  icon: React.ReactElement;
  component: React.ReactElement;
}

interface SiteEmissionData {
  site: string;
  location: string;
  emission: number;
  percent: number;
  [key: string]: any;
}

interface SitesProps {
  SitesData: SiteEmissionData[];
  loading: boolean;
  totalEmissionsValue: number;
}

interface AssetEmissionData {
  asset: string;
  emission: number;
  percent: number;
  [key: string]: any;
}

interface AssetsProps {
  AssetData: AssetEmissionData[];
  loading: boolean;
  totalEmissionsValue?: number; 
}
interface CountryEmissionData {
  country: string; 
  emission: number;
  percent: number;
  [key: string]: any;
}

interface CountriesProps {
  CountriesData: CountryEmissionData[];
  loading: boolean;
  totalEmissionsValue: number;
}

interface ScopeEmissionData {
  scope: string;
  emission: number;
  percent: number;
  [key: string]: any;
}

interface DynamicForScopeDataProps {
  data: ScopeEmissionData[]; 
  totalEmissionsValue?: number; 
}

interface ScopeDataObject {
  scope: string;
  emission_sources: any[];
}

interface ScopesProps {
  ScopesData: ScopeDataObject[];
  loading: boolean;
  target?: string; 
  totalEmissionsValue: number;
}

interface Tier2FactorItem {
  id: string | number;  
  name?: string;    
  factor_name?: string;
  total_emission?: number;
}

interface Tier2FactorProps {
  Tier2FactorData: Tier2FactorItem[];
  loading: boolean;
  totalEmissionsValue: number;
}

interface EmissionDetailsParams {
  type: string;
  value: string;
}

interface EmissionItem {
  item: {
    fromDate: string;
    toDate: string;
    calculatedCarbonFactors?: {
      Total_Emissions: number;
    };
    quantity?: Record<string, any>;
    reportingYear?: string;
  };
  custom_factor?: {
    activity?: Record<string, any>;
    eFactors?: Record<string, any>;
    uom?: Record<string, any>;
  };
  company_asset?: {
    assetName?: string;
  };
}


export type { 
  EmissionsBreakdownViewProps,
  EmissionBreakdownData,
  TabItem,
  SiteEmissionData,
  SitesProps,
  AssetEmissionData,
  AssetsProps,
  CountryEmissionData,
  CountriesProps,
  ScopeEmissionData,
  DynamicForScopeDataProps,
  ScopeDataObject,
  ScopesProps,
  Tier2FactorItem,
  Tier2FactorProps,
  EmissionDetailsParams,
  EmissionItem
}