import { create } from 'zustand';
import Requests from '../api';
import { IAnomaly, ICollectedData } from '../types/carbon.types';

interface EmissionsReviewStore {
  // Manual data
  manualCollectedData: ICollectedData['datasets'];
  manualPagination: ICollectedData['pagination'];
  manualIsLoading: boolean;
  // Batch data
  batchCollectedData: ICollectedData['datasets'];
  batchPagination: ICollectedData['pagination'];
  batchIsLoading: boolean;
  // Legacy (for backward compatibility)
  collectedData: ICollectedData['datasets'];
  pagination: ICollectedData['pagination'];
  anomalyManualInput: IAnomaly['anomalies_datasets'][];
  anomalyBatchInput: IAnomaly['anomalies_datasets'][];
  anomalyAverage: IAnomaly['average'];
  anomalyMax: IAnomaly['max'];
  anomalyMin: IAnomaly['min'];
  assetTypeAll: any;
  error: string | null;
  isLoading: boolean;
  selectedRow: number | null;
  selectedItemsId: number | null;
  // fetchCollectedData: (inputTypes: string, page: number) => Promise<void>;
  fetchManualData: (page: number) => Promise<void>;
  fetchBatchData: (page: number) => Promise<void>;
  fetchDataAnomaly: () => Promise<void>;
  getAssetTypeAll: () => Promise<void>;
  allItemSpecificities: any;
  emissionsAll: any;
  associatedFactors: any;
  emissions: any;
  getItemSpecificities: (companyAssetId: string) => Promise<void>;
  setSelectedRow: (row: number | null) => void;
  setSelectedItemsId: (id: number | null) => void;
  // data quality
  dataQualityScore: any;
  fetchDataQualityScore: () => Promise<void>;

  approveDataset: (datasetId: string) => Promise<void>;
  approvingDatasetId: string | null;
}

export const useEmissionsReviewStore = create<EmissionsReviewStore>((set, get) => ({
  // Manual collected data
  manualCollectedData: [],
  manualPagination: {
    has_next: false,
    has_prev: false,
    page: 0,
    pages: 0,
    per_page: 0,
    total: 0,
  },
  manualIsLoading: false,
  // Batch collected data
  batchCollectedData: [],
  batchPagination: {
    has_next: false,
    has_prev: false,
    page: 0,
    pages: 0,
    per_page: 0,
    total: 0,
  },
  batchIsLoading: false,
  // Legacy collected data (for backward compatibility)
  collectedData: [],
  pagination: {
    has_next: false,
    has_prev: false,
    page: 0,
    pages: 0,
    per_page: 0,
    total: 0,
  },
  // anomaly
  anomalyManualInput: [],
  anomalyBatchInput: [],
  anomalyAverage: 0,
  anomalyMax: 0,
  anomalyMin: 0,
  // for both
  assetTypeAll: [],
  error: null,
  isLoading: false,
  selectedRow: null,
  selectedItemsId: null,
  allItemSpecificities: [],
  emissionsAll: [],
  associatedFactors: [],
  emissions: [],
  // data quality
  dataQualityScore: [],
  approvingDatasetId: null,
  // functions
  /////////////////////
  // collected data
  /////////////////////
  // fetchCollectedData: async (inputTypes: string, page: number) => {
  //   set({ isLoading: true });

  //   try {
  //     const response = await Requests.S2.getCollectedData(inputTypes, page);
  //     console.log('response============', response);

  //     const { datasets, pagination } = response.data as ICollectedData;

  //     // Store data separately based on input type
  //     if (inputTypes === 'manual') {
  //       set({
  //         manualCollectedData: datasets,
  //         manualPagination: pagination,
  //         collectedData: datasets, // Legacy support
  //         pagination: pagination, // Legacy support
  //         isLoading: false,
  //       });
  //     } else if (inputTypes === 'batch') {
  //       set({
  //         batchCollectedData: datasets,
  //         batchPagination: pagination,
  //         collectedData: datasets, // Legacy support
  //         pagination: pagination, // Legacy support
  //         isLoading: false,
  //       });
  //     } else {
  //       // Fallback for other types
  //       set({
  //         collectedData: datasets,
  //         pagination: pagination,
  //         isLoading: false,
  //       });
  //     }
  //   } catch (err: any) {
  //     set({ isLoading: false });
  //     err.response?.data.error ? set({ error: err.response?.data.error }) : '';
  //     err.response?.data.message ? set({ error: err.response?.data.message }) : '';
  //   }
  // },
  /////////////////////
  // approve
  /////////////////////
  approveDataset: async (datasetId: string) => {
    set({ approvingDatasetId: datasetId });

    try {
      const response = await Requests.S2.approveDataset(datasetId);
      console.log('response============', response);

      set({ approvingDatasetId: null });
    } catch (err: any) {
      set({ approvingDatasetId: null });
      err.response?.data.error ? set({ error: err.response?.data.error }) : '';
      err.response?.data.message ? set({ error: err.response?.data.message }) : '';
    }
  },
  /////////////////////
  // fetch Manual Data
  /////////////////////
  fetchManualData: async (page: number) => {
    set({ manualIsLoading: true });

    try {
      const response = await Requests.S2.getCollectedData('manual', page);
      console.log('Manual data response(review)============', response);

      const { datasets, pagination } = response.data as ICollectedData;

      set({
        manualCollectedData: datasets,
        manualPagination: pagination,
        manualIsLoading: false,
      });
    } catch (err: any) {
      set({ manualIsLoading: false });
      err.response?.data.error ? set({ error: err.response?.data.error }) : '';
      err.response?.data.message ? set({ error: err.response?.data.message }) : '';
    }
  },
  /////////////////////
  // fetch Batch Data
  /////////////////////
  fetchBatchData: async (page: number) => {
    set({ batchIsLoading: true });

    try {
      const response = await Requests.S2.getCollectedData('batch', page);
      console.log('Batch data response(review)============', response);

      const { datasets, pagination } = response.data as ICollectedData;

      set({
        batchCollectedData: datasets,
        batchPagination: pagination,
        batchIsLoading: false,
      });
    } catch (err: any) {
      set({ batchIsLoading: false });
      err.response?.data.error ? set({ error: err.response?.data.error }) : '';
      err.response?.data.message ? set({ error: err.response?.data.message }) : '';
    }
  },
  /////////////////////
  // fetch Data Anomaly
  /////////////////////
  fetchDataAnomaly: async () => {
    set({ isLoading: true });

    try {
      const response = await Requests.S2.getDataAnomaly();
      console.log('Anomaly data response============', response);

      const datasets = response.data?.anomalies_datasets || [];

      const anomalyManualInput = datasets.filter((item: any) => item.inputType === 'manual');
      const anomalyBatchInput = datasets.filter((item: any) => item.inputType === 'batch');
      set({
        anomalyManualInput: anomalyManualInput || [],
        anomalyBatchInput: anomalyBatchInput || [],
        anomalyAverage: response.data?.average || 0,
        anomalyMax: response.data?.max || 0,
        anomalyMin: response.data?.min || 0,
        isLoading: false,
      });
    } catch (err: any) {
      console.error('Error fetching anomaly data:', err);
      set({
        isLoading: false,
        error: err.response?.data?.error || err.response?.data?.message || err.message,
      });
    }
  },
  /////////////////////
  // get Asset TypeAll : for both
  /////////////////////
  getAssetTypeAll: async () => {
    try {
      const response = await Requests.S2.getAssets();
      set({ assetTypeAll: response.data });
    } catch (err: any) {
      set({ error: err.response?.data.error || err.response?.data.message });
      console.log(err);
    }
  },
  //////////////////////////////
  // edit review manual input
  //////////////////////////////
  getItemSpecificities: async (companyAssetId: string) => {
    try {
      const [specificitiesRes, { data: customFactorsRes }] = await Promise.all([
        Requests.S2.fetchItemSpecificities(),
        Requests.S2.fetchCompanyAssetsByType(companyAssetId),
      ]);
      set({
        allItemSpecificities: specificitiesRes?.data,
        emissionsAll: customFactorsRes?.associated_emissions,
        associatedFactors: customFactorsRes?.associated_factors,
        emissions: customFactorsRes?.associated_emissions?.map((el: any) => el.asset),
      });
    } catch (err: any) {
      set({ error: err.response?.data.error || err.response?.data.message });
      console.log(err);
    }
  },
  setSelectedRow: (row: number | null) => set({ selectedRow: row }),
  setSelectedItemsId: (id: number | null) => set({ selectedItemsId: id }),
  ////////////////
  // data quality
  ////////////////
  fetchDataQualityScore: async () => {
    try {
      const response = await Requests.S2.get_data_quality_score();
      set({ dataQualityScore: response.data });
    } catch (err: any) {
      set({ error: err.response?.data.error || err.response?.data.message });
      console.log(err);
    }
  },
}));
