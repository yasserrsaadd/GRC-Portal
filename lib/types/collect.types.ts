import { EmissionBreakdownData, EmissionItem } from '@/lib/types/measure.types';

export interface ReportData {
  report_url: string;
  reporting_year?: string;
  created_at?: string;
  id?: string | number;
}

export interface ReportHistoryItem {
  id: string | number;
  created_at: string;
  reporting_year: string;
  report_url: string;
}

interface ManualFormProps {
  AssetsError: string | null | undefined;
  loading: boolean;
  getTableData: (type: string | "manual" | "batch", page?: number) => void | Promise<void>;
  allItemSpecificities: {
    location_specificity: { location: string }[];
    source_physical: { source: string }[];
    source_service: { source: string }[];
  } | null | undefined;
  assetTypeAll: AssetType[];
}
interface PaginationInfo {
  page: number;
  per_page: number;
  total: number;
  has_prev: boolean;
  has_next: boolean;
}

interface CustomFactor {
  activity: Record<string, string | number>;
  eFactors: Record<string, string | number>;
  uom: Record<string, string | number>;
  emissionSourceId: string | number;
}

interface CompanyAsset {
  id: string | number;
  assetName: string;
  projectIds?: number[];
}

interface DatasetItem {
  customFactor: CustomFactor;
  reportingYear: number;
  companyAsset: CompanyAsset;
  fromDate: string;
  toDate: string;
  quantity: Record<string, string | number>;
}

interface UploadFileLinks {
  evidence?: Record<string, string>;
}

interface Dataset {
  reviewState: boolean | null;
  items: DatasetItem[];
  uploadedDT: string;
  uploadFileLinks: UploadFileLinks;
}

interface ApiData {
  pagination: PaginationInfo;
  datasets: Dataset[];
}

interface StatusMap {
  [key: string]: {
    bg: string;
    text: string;
  };
  Pending: {
    bg: string;
    text: string;
  };
  Accepted: {
    bg: string;
    text: string;
  };
  Rejected: {
    bg: string;
    text: string;
  };
}

interface AssetType {
  id: string | number;
  asset: string;
}

interface ManualTableProps {
  data: ApiData | undefined;
  loading: boolean;
  Status: StatusMap;
  assetTypeAll: AssetType[];
  getTableData: (type: string | "manual" | "batch", page?: number) => void | Promise<void>;
  error?: string | undefined;
}

interface CollectMultiselectFilterProps {
  setValue: React.Dispatch<React.SetStateAction<string[]>>;
  value: string[];
  style?: string;
}

interface PaginationInfo {
  page: number;
  per_page: number;
  total: number;
  has_prev: boolean;
  has_next: boolean;
}

interface Dataset {
  [key: string]: any;
}

interface ApiData {
  pagination: PaginationInfo;
  datasets: Dataset[];
  message?: string;
}

interface AssetType {
  id: string | number;
  asset: string;
}

interface StatusMap {
  key: {
    bg: string;
    text: string;
  };
  Pending: {
    bg: string;
    text: string;
  };
  Accepted: {
    bg: string;
    text: string;
  };
  Rejected: {
    bg: string;
    text: string;
  };
}

interface AllItemSpecificities {
  location_specificity: { location: string }[];
  source_physical: { source: string }[];
  source_service: { source: string }[];
}

interface ManualInputsTabProps {
  assetTypeDrop: string[];
  assetTypeAll: AssetType[];
  AssetsError: string | null;
  handelAssetType: () => Promise<void>;
  loading: boolean;
  getTableData: (type: "manual" | "batch", page?: number) => Promise<void>;
  loadingTable: boolean;
  data: ApiData | undefined;
  Status: StatusMap;
  error: string | undefined;
  allItemSpecificities: AllItemSpecificities | undefined;
}

interface CustomFactor {
  quantityKeys?: string[];
  additionalPayload?: Record<string, any>;
}

interface ManualInputPopUpProps {
  opened?: boolean;
  data: any;
  close?: () => void;
  handleSaveAdditionalPayload?: (item: string) => void;
  t?: (key: string) => string; // Basic t function type
  handleInputChange?: (key: string, value: any, section: string) => void;
  title?: string;
  item?: "quantityKeys" | "additional_payload";
  inputValues?: Record<string, Record<string, any>>;
  customFactors?: CustomFactor[];
  PopUpInputs?: any;
  assignDataBasedOnActivity?: () => void;
  handleModalChange?: () => void;
  onInputChange: (key: string, value: any) => void;
  initialValues?: Record<string, any>;
}

interface PaginationInfo {
  page: number;
  per_page: number;
  total: number;
  has_prev: boolean;
  has_next: boolean;
}

interface Dataset {
  key: string; // Allow for other properties
}

interface ApiData {
  pagination: PaginationInfo;
  datasets: Dataset[];
  message?: string;
}

interface AssetType {
  id: string | number;
  asset: string;
}

interface StatusMap {
  key:{
    bg: string;
    text: string;
  };
  Pending: {
    bg: string;
    text: string;
  };
  Accepted: {
    bg: string;
    text: string;
  };
  Rejected: {
    bg: string;
    text: string;
  };
}

interface AllItemSpecificities {
  location_specificity: { location: string }[];
  source_physical: { source: string }[];
  source_service: { source: string }[];
}

interface CollectViewProps {
  target?: string;
}

// Complete type definitions for form values and data structures
interface ManualFormValues {
  fromDate: string | Date;
  toDate: string | Date;
  departmentProject: string;
  assetsType: string;
  assets: string;
  activity: Record<string, string | number> | string;
  eFactors: Record<string, string | number> | string;
  uom: Record<string, string | number> | string;
  quantity: Record<string, string | number>;
  reportingYear: string | number;
  additionalPayload: Record<string, any>;
  file: File[];
  source_physical: string;
  source_service: string;
  location_specificity: string;
  actual_data: string;
  evidenceFiles: File[];
  emission_factor_id: string;
}

interface DepartmentProject {
  id: number;
  name: string;
  description?: string;
}

interface EmissionSourceData {
  emissionSourceId: string | number;
  quantityKeys: string[];
  activities?: Record<string, any>;
  eFactors?: Record<string, any>;
  uom?: Record<string, any>;
  associated_emissions?: any[];
  associated_factors?: any[];
}

interface PaginatedManualData {
  datasets: Dataset[];
  pagination: PaginationInfo;
  message?: string;
}

interface Specificity {
  location_specificity: { location: string }[];
  source_physical: { source: string }[];
  source_service: { source: string }[];
}


// Based on usage in BatchTable and PopUpTable (item.items)
interface BudgetItem {
  companyAsset: CompanyAsset;
  customFactor: CustomFactor;
  dataset: any; // Define more strictly if possible
  fromDate?: string;
  toDate?: string;
  quantity: Record<string, string | number>;
  reportingYear: number;
}

// Based on usage in BatchTable and PopUpTable (data)
interface BatchDataSet {
  id: string;
  uploadedDT: string;
  reviewState: boolean | null;
  items: BudgetItem[];
  uploadFileLinks?: {
    template: Record<string, string>;
    // Add other file link types if they exist
  };
}

// Based on data prop in BatchTable
interface PaginationData {
  page: number;
  per_page: number;
  total: number;
  has_prev: boolean;
  has_next: boolean;
}

// Based on data prop in BatchTable
interface BatchData {
  datasets: BatchDataSet[];
  pagination: PaginationData;
}

// Based on allItemSpecificities prop
interface SpecificityItem {
  location: string;
  source: string;
  // Define based on actual object structure
}

interface BillingData {
  "Billing Period": string;
  "Cost per kWh": number;
  "Customer Number": string;
  "Statement Date": string;
  "Total Energy Cost (excl. VAT)": number;
  "Total Energy Cost (incl. VAT)": number;
  "Total kWh Consumed": number;
}

// The data structure for an item in the main table
interface ExtractedDataItem {
  id: string; // or number, adjust as needed
  file_url: string;
  data: BillingData;
}

// The Zustand store state and actions
interface AIDataDrivenStore {
  data: ExtractedDataItem[];
  loading: boolean;
  setData: (data: ExtractedDataItem[]) => void;
  setLoading: (loading: boolean) => void;
}

export interface EmissionsOverviewData {
  total_emissions: number;
  [key: string]: any;
}

interface NetZeroState {
  // --- Net Zero Loading States ---
  isLoadingAssetTypes: boolean;
  isLoadingAssets: boolean;
  isLoadingRecords: boolean;
  isLoadingSpecificities: boolean;
  isSubmittingForm: boolean;
  isSubmittingBatch: boolean;

  // --- Net Zero Error State ---
  error: string | null;
  loading: boolean;
  // --- Net Zero Data States ---
  assetTypes: AssetType[];
  assetTypeDrop: string[];
  companyAssets: CompanyAsset[];
  departments: DepartmentProject[];
  manualRecords: PaginatedManualData | null;
  batchRecords: PaginatedManualData | null;
  itemSpecificities: Specificity | null;
  // --- Net Zero Form States ---
  selectedAssetId: number | string;
  emissionSourceData: EmissionSourceData | null;
  currentPage: number;
  file: File | null;
  evidence: File[];
  selectedAssetType: string | undefined;
  selectedLocation: string | undefined;
  selectedSourcePhysical: string | undefined;
  selectedSourceService: string | undefined;
  // --- NEW: AI Data Driven State ---
  aiData: ExtractedDataItem[];
  aiFiles: File[]; // For upload
  isLoadingAiData: boolean; // For table data
  isLoadingAiUpload: boolean;
  isLoadingAiDelete: boolean;
  isLoadingAiUpdate: boolean;

  tdLoading: boolean;
  tdSubmitLoading: boolean;
  tdError: string | null;
  tdDynamicFactors: any[]; // TODO: Define proper type
  tdEmissionSourceId: number | null;

  isLoadingEmissionsOverview: boolean;
  emissionsOverview: EmissionsOverviewData | null;
  totalEmissions: number | null; // For the specific value
  isLoadingEmissionsBreakdown: boolean;
  emissionsBreakdown: EmissionBreakdownData | null;
  emissionDetails: EmissionItem[];

  // Report states
  isLoadingReport: boolean;
  reportData: ReportData | null;
  isLoadingReportHistory: boolean;
  reportHistory: ReportHistoryItem[] | null;

  fetchTdEmissionSourceId: (activeMethod: string, transportOrDistribution: string, upOrDownstream: string) => Promise<void>,
  fetchTdDynamicFactors: (upStreamOrDownstream: string, approachType: string, activeMethod: string, formState: any) => Promise<void>,
  
  submitTdFullForm: (payload: {
  customFactorValues: any;
  qtyInputs: any;
  reportingYearValue: string;
  selected: string;
  dynamicFactors: any;
  emissionSourceId: number | null;
  }) => Promise<void>,
  resetTdState: () => void,

  // --- Net Zero Actions ---
  fetchAssetTypes: () => Promise<void>;
  fetchCompanyAssets: () => Promise<void>;
  fetchDepartments: () => Promise<void>;
  fetchItemSpecificities: () => Promise<void>;
  fetchManualRecords: (page?: number) => Promise<void>;
  fetchBatchRecords: (page?: number) => Promise<void>;
  fetchTableData: (page: number, type: string) => Promise<void>;
  fetchEmissionSourceData: (assetId: number | string) => Promise<void>;
  submitManualForm: (
    formValues: ManualFormValues
  ) => Promise<{ success: boolean; message?: string }>;
  setFile: (file: File | null) => void;
  setEvidence: (evidence: File[]) => void;
  removeEvidence: (index: number) => void;
  setSelectedAssetType: (type: string | undefined) => void;
  setSelectedLocation: (location: string | undefined) => void;
  setSelectedSourcePhysical: (physical: string | undefined) => void;
  setSelectedSourceService: (service: string | undefined) => void;
  resetBatchForm: () => void;
  storeFilledTemplate: () => Promise<void>;
  setSelectedAssetId: (assetId: number | string) => void;
  setCurrentPage: (page: number) => void;
  clearError: () => void;
  resetState: () => void;
  isStep2Complete: () => boolean;
  isStep3Complete: () => boolean;
  fetchEmissionsOverview: () => Promise<void>;
  fetchEmissionsBreakdown: () => Promise<void>;
  fetchEmissionDetails: (type: string, value: string) => Promise<void>;
  generateReport: (reportingYear: string) => Promise<void>;
  getReportHistory: () => Promise<void>;

  // Note: 'error' state is shared

  // --- NEW: AI Data Driven Actions ---
  setAiFiles: (files: File[]) => void;
  handleRemoveAiFile: (indexToRemove: number) => void;
  fetchAiData: () => Promise<void>;
  deleteAiData: (id: string | number) => Promise<void>;
  updateAiData: (
    updateData: BillingData,
    id: string | number
  ) => Promise<void>;
  uploadAiData: () => Promise<void>; // Gets files from state
}

interface TdState {
  tdLoading: boolean;
  tdSubmitLoading: boolean;
  tdError: string | null;
  tdDynamicFactors: any | null; // Type this properly based on API response
  tdEmissionSourceId: number | null;
}

interface TdFormProps {
  TransportationOrDistribution: "Transportation" | "Distribution";
  upStreamOrDownstream: "Upstream" | "Downstream";
}

interface TdActions {
  fetchTdEmissionSourceId: (
    activeMethod: string,
    transportOrDistribution: string,
    upOrDownstream: string
  ) => Promise<void>;
  fetchTdDynamicFactors: (
    upStreamOrDownstream: string,
    approachType: string,
    activeMethod: string,
    
    formState: any
  ) => Promise<void>;
  submitTdFullForm: (payload: {
    customFactorValues: any;
    qtyInputs: any;
    reportingYearValue: string;
    selected: string;
    dynamicFactors: any;
    emissionSourceId: number | null;
  }) => Promise<void>;
  resetTdState: () => void;
}

// Export all types
export type { AIDataDrivenStore, AllItemSpecificities, ApiData, AssetType, BatchData, BatchDataSet, BillingData, BudgetItem, CollectMultiselectFilterProps, CollectViewProps, CompanyAsset, CustomFactor, Dataset, DepartmentProject, EmissionSourceData, ExtractedDataItem, ManualFormProps, ManualFormValues, ManualInputPopUpProps, ManualInputsTabProps, ManualTableProps, NetZeroState, PaginatedManualData, PaginationData, PaginationInfo, Specificity, SpecificityItem, StatusMap, TdActions, TdFormProps, TdState };


