"use client";

import Requests from "@/lib/api"; 
import type {
  NetZeroState, 
  AssetType,
  CompanyAsset,
  DepartmentProject,
  EmissionSourceData,
  ManualFormValues,
  PaginatedManualData,
  Specificity,
  EmissionsOverviewData,
  BillingData, 
  ExtractedDataItem, 
} from "@/lib/types/collect.types"; 
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { toast } from "sonner";
import { getUniqueYearEmissions } from "../utils/getUniqueYear";

const initialState: Omit<
  NetZeroState,
  // Net Zero Actions
  | "fetchAssetTypes"
  | "fetchCompanyAssets"
  | "fetchDepartments"
  | "fetchItemSpecificities"
  | "fetchManualRecords"
  | "fetchBatchRecords"
  | "fetchTableData"
  | "fetchEmissionSourceData"
  | "submitManualForm"
  | "setFile"
  | "setEvidence"
  | "removeEvidence"
  | "setSelectedAssetType"
  | "setSelectedLocation"
  | "setSelectedSourcePhysical"
  | "setSelectedSourceService"
  | "resetBatchForm"
  | "storeFilledTemplate"
  | "setSelectedAssetId"
  | "setCurrentPage"
  | "clearError"
  | "resetState"
  | "isStep2Complete"
  | "isStep3Complete"
  //  AI Data Driven Actions
  | "setAiFiles"
  | "handleRemoveAiFile"
  | "fetchAiData"
  | "deleteAiData"
  | "updateAiData"
  | "uploadAiData"
  //  Add the T&D actions to the Omit list ---
  | "fetchTdEmissionSourceId"
  | "fetchTdDynamicFactors"
  | "submitTdFullForm"
  | "resetTdState"
  | "fetchEmissionsOverview"
  | "fetchEmissionsBreakdown"
  | "fetchEmissionDetails"
  | "generateReport"
  | "getReportHistory"
> = {
  // Net Zero States
  isLoadingAssetTypes: false,
  isLoadingAssets: false,
  isLoadingRecords: false,
  isLoadingSpecificities: false,
  isSubmittingForm: false,
  isSubmittingBatch: false,
  error: null,
  assetTypes: [],
  assetTypeDrop: [],
  companyAssets: [],
  departments: [],
  manualRecords: null,
  batchRecords: null,
  itemSpecificities: null,
  selectedAssetId: "",
  emissionSourceData: null,
  currentPage: 1,
  file: null,
  evidence: [],
  selectedAssetType: undefined,
  selectedLocation: undefined,
  selectedSourcePhysical: undefined,
  selectedSourceService: undefined,

  //  AI Data Driven States
  aiData: [],
  aiFiles: [],
  isLoadingAiData: false,
  isLoadingAiUpload: false,
  isLoadingAiDelete: false,
  isLoadingAiUpdate: false,
  //  the T&D initial states ---
  tdLoading: false,
  tdSubmitLoading: false,
  tdError: null,
  tdDynamicFactors: [],
  tdEmissionSourceId: null,
  isLoadingEmissionsOverview: false,
  isLoadingEmissionsBreakdown: false,
  emissionsBreakdown: null,
  emissionsOverview: null,
  totalEmissions: null,
  emissionDetails: [],
  loading: true,
  // Report states
  isLoadingReport: false,
  reportData: null,
  isLoadingReportHistory: false,
  reportHistory: null,
};

export const useNetZeroStore = create<NetZeroState>()(
  persist(
    (set, get) => ({
      ...initialState,

      fetchAssetTypes: async () => {
        set({ isLoadingAssetTypes: true, error: null });
        try {
          const response = await Requests.S2.getAllAssetTypes();
          if (response.success && response.data) {
            set({
              assetTypes: response.data,
              assetTypeDrop: response.data.map((item: AssetType) => item.asset),
              isLoadingAssetTypes: false,
            });
          } else {
            throw new Error(response.message || "Failed to fetch asset types");
          }
        } catch (error: any) {
          set({
            error: error.message || "Failed to fetch asset types",
            isLoadingAssetTypes: false,
          });
        }
      },

      fetchCompanyAssets: async () => {
        set({ isLoadingAssets: true, error: null });
        try {
          const response = await Requests.S2.getCompanyAssets();
          if (response.success && response.data) {
            set({
              companyAssets: response.data,
              isLoadingAssets: false,
            });
          } else {
            throw new Error(
              response.message || "Failed to fetch company assets"
            );
          }
        } catch (error: any) {
          set({
            error: error.message || "Failed to fetch company assets",
            isLoadingAssets: false,
          });
        }
      },
      fetchDepartments: async () => {
        try {
          const response = await Requests.S2.getDepartmentProjects();
          if (response.success && response.data?.departments) {
            set({ departments: response.data.departments });
          }
        } catch (error: any) {
          set({ error: error.message || "Failed to fetch departments" });
        }
      },
      fetchTableData: async (page: number, type: string) => {
        set({ isLoadingRecords: true, error: null });
        try {
          const response = await Requests.S2.getTableData(page, type);
          if (response.success && response.data) {
            set({
              manualRecords: response.data.manualRecords || null,
              batchRecords: response.data.batchRecords || null,
              isLoadingRecords: false,
            });
          } else {
            throw new Error(response.message || "Failed to fetch table data");
          }
        } catch (error: any) {
          set({
            error: error.message || "Failed to fetch table data",
            isLoadingRecords: false,
          });
        }
      },
      fetchItemSpecificities: async () => {
        set({ isLoadingSpecificities: true, error: null });
        try {
          const data = await Requests.S2.getItemSpecificities();
          set({
          itemSpecificities: data,
          isLoadingSpecificities: false
        });
        } catch (error: any) {
          set({
            error: error.message || "Failed to fetch item specificities",
            isLoadingSpecificities: false,
          });
        }
      },
      fetchManualRecords: async (page = 1) => {
        set({ isLoadingRecords: true, error: null, currentPage: page });
        try {
          const response = await Requests.S2.getTableData(page, "manual");
          if (response.success) {
            set({
              manualRecords: response.data,
              isLoadingRecords: false,
            });
          } else {
            throw new Error(
              response.message || "Failed to fetch manual records"
            );
          }
        } catch (error: any) {
          set({
            error: error.message || "Failed to fetch manual records",
            isLoadingRecords: false,
          });
        }
      },
      fetchBatchRecords: async (page = 1) => {
        set({ isLoadingRecords: true, error: null, currentPage: page });
        try {
          const response = await Requests.S2.getTableData(page, "batch");
          if (response.success) {
            set({
              batchRecords: response.data,
              isLoadingRecords: false,
            });
          } else {
            throw new Error(
              response.message || "Failed to fetch batch records"
            );
          }
        } catch (error: any) {
          set({
            error: error.message || "Failed to fetch batch records",
            isLoadingRecords: false,
          });
        }
      },
      fetchEmissionSourceData: async (assetId: number | string) => {
        set({ error: null, selectedAssetId: assetId });
        try {
          const response = await Requests.S2.getEmissionSources(assetId);
          if (response.success && response.data) {
            set({
              emissionSourceData: response.data,
            });
          } else {
            throw new Error(
              response.message || "Failed to fetch emission source data"
            );
          }
        } catch (error: any) {
          set({
            error: error.message || "Failed to fetch emission source data",
          });
        }
      },
      submitManualForm: async (formValues: ManualFormValues) => {
        set({ isSubmittingForm: true, error: null });
        try {
          const { data: uploadedFilesData } =
            await Requests.S2.uploadEvidenceFiles(formValues.file);
          
            const evidenceFilesPayload = Array.isArray(uploadedFilesData) 
            ? uploadedFilesData 
            : (uploadedFilesData ? [uploadedFilesData] : []);
          
            const state = get();
          
            const companyAsset = state.companyAssets.find(
            (asset: CompanyAsset) => asset.assetName === formValues.assets
          );
          if (!companyAsset) {
            throw new Error("Selected company asset could not be found");
          }
          
          const quantitiesArray = Object.entries(formValues.quantity || {}).map(
            ([key, value]) => ({
              key: key,
              value: Number(value),
            })
          );

const payload = {
            project_id: formValues.departmentProject, //  expects string
            asset_id: companyAsset.id, // expects string UUID
            
            // This is a guess, you need to find the correct ID
            // emission_factor_id: emissionFactorId, 
            
            //^ ⚠️: This assumes formValues.source_physical is now an ID (UUID)
            source_physical_id: formValues.source_physical,
            //^ ⚠️ : This assumes formValues.source_service is now an ID (UUID)
            source_service_id: formValues.source_service,
            //^ ⚠️ : This assumes formValues.location_specificity is now an ID (UUID)
            location_specificity_id: formValues.location_specificity,
            
            from_date: formValues.fromDate,
            to_date: formValues.toDate,
            reporting_year: formValues.reportingYear.toString(),
            
            quantities: quantitiesArray,
            evidence_files: evidenceFilesPayload, 
            estimated: formValues.actual_data !== "actual",
            input_type: "Manual", 
            // These fields were in your original payload but not Postman.
            // Kept them, as 'additionalPayload' might be relevant.
            activity: formValues.activity || {},
            eFactors: formValues.eFactors || {},
            uom: formValues.uom || {},
            additionalPayload: formValues.additionalPayload || null,
          };

          const response = await Requests.S2.submitManualInputForm(payload);
          if (response.success) {
            set({ isSubmittingForm: false });
            await get().fetchManualRecords(get().currentPage);
            return { success: true, message: "Form submitted successfully" };
          } else {
            throw new Error(response.message || "Failed to submit form");
          }
        } catch (error: any) {
          set({
            error: error.message || "Failed to submit form",
            isSubmittingForm: false,
          });
          return { success: false, message: error.message };
        }
      },
      setFile: (file: File | null) => {
        set({ file });
        if (!file) {
          set({ evidence: [] });
        }
      },
      setEvidence: (evidence: File[]) => set({ evidence }),
      removeEvidence: (indexToRemove: number) => {
        set((state : NetZeroState) => ({
          evidence: state.evidence.filter((_: File, idx: number) => idx !== indexToRemove),
        }));
      },
      setSelectedAssetType: (type: string | undefined) => {
        set({ selectedAssetType: type, file: null, evidence: [] });
      },
      setSelectedLocation: (location: string | undefined) => set({ selectedLocation: location }),
      setSelectedSourcePhysical: (physical: string | undefined) =>
        set({ selectedSourcePhysical: physical }),
      setSelectedSourceService: (service: string | undefined) =>
        set({ selectedSourceService: service }),
      resetBatchForm: () => {
        set({
          file: null,
          evidence: [],
          selectedAssetType: undefined,
          selectedLocation: undefined,
          selectedSourcePhysical: undefined,
          selectedSourceService: undefined,
          isSubmittingBatch: false,
        });
      },

      fetchTdEmissionSourceId: async (
        activeMethod: string,
        transportOrDistribution: string,
        upOrDownstream: string
      ) => {
        try {
          const response = await Requests.S2.getTdAssetTypes();          
          if (response.success && response.data) {
            const flowType = upOrDownstream.toLowerCase().trim();
            
            const matched = response.data.find((e: any) => {
              const asset = e.asset?.toLowerCase().trim().split(" ");
              return asset[0] == flowType; // Logic from original store
            });

            if (matched) {
              set({ tdEmissionSourceId: matched.id });
            } else {
              console.warn("No matching T&D Emission Source ID found.");
              set({ tdEmissionSourceId: null });
            }
          } 
          else {
            throw new Error(response.message || "Failed to fetch T&D asset types");
          }
        } catch (err: any) {
          console.error("Error in fetchTdEmissionSourceId:", err);
          set({ tdError: err.message || "Failed to fetch T&D asset types" });
        }
      },

      fetchEmissionsOverview: async () => {
        set({ isLoadingEmissionsOverview: true, error: null });
        try {
          const response = await Requests.S2.getEmissionsOverview();
          if (response.success && response.data) {
            set({
              emissionsOverview: response.data.emissions_overview,
              totalEmissions: response.data.emissions_overview?.total_emissions,
              isLoadingEmissionsOverview: false,
            });
          } else {
            throw new Error(response.message || "Failed to fetch emissions overview");
          }
        } catch (error: any) {
          const errorMessage = error.message || "Failed to fetch emissions overview";
          set({
            error: errorMessage,
            isLoadingEmissionsOverview: false,
            emissionsOverview: null,
            totalEmissions: null,
          });
          toast.error(errorMessage);
        }
      },

      fetchEmissionsBreakdown: async () => {
        set({ isLoadingEmissionsOverview: true, error: null });
        try {
          const response = await Requests.S2.getEmissionsBreakdown();
          if (response.success && response.data) {
            set({
              emissionsBreakdown: response.data,
              isLoadingEmissionsOverview: false,
            });
          } else {
            throw new Error(response.message || "Failed to fetch emissions breakdown");
          }
        } catch (error: any) {
          const errorMessage = error.message || "Failed to fetch emissions breakdown";
          set({
            error: errorMessage,
            isLoadingEmissionsOverview: false,
            emissionsBreakdown: null,
          });
          toast.error(errorMessage);
        }
      },

      fetchTdDynamicFactors: async (
        upStreamOrDownstream: string,
        approachType: string,
        activeMethod: string,
        formState: Record<string, any>
      ) => {
        set({ tdLoading: true, tdError: null });
        try {
          const payload = [
            {
              assettype: "Transportation and Distribution",
              category_type:
                upStreamOrDownstream == "Downstream"
                  ? "Downstream T&D"
                  : "Upstream T&D",
              approach: approachType,
              method: activeMethod,
              ...formState,
            },
          ];
          
          const response = await Requests.S2.getEmissionResource(payload);
          if (response.success && response.status == 200) {
            set({ tdDynamicFactors: response.data, tdLoading: false });
          } else {
            const errorMsg = response.message || "Failed to fetch dynamic factors";
            set({ tdDynamicFactors: [], tdLoading: false, tdError: errorMsg });
          }
        } catch (error: any) {
          const errorMessage =
            error.response?.data?.error ||
            error.response?.data?.message ||
            error.message ||
            "An error occurred while fetching data.";
          set({ tdError: errorMessage, tdLoading: false, tdDynamicFactors: [] });
        }
      },

    fetchEmissionDetails: async (type: string, value: string) => {
        set({ loading: true, error: null }); 
        
        try {
          const data = await Requests.S2.getEmissionDetails({ type, value });
          
          set({ emissionDetails: data, loading: false });
          
        } catch (error) {
          console.error("Error in netzeroStore:", error);
          set({ 
            emissionDetails: [], 
            loading: false, 
            error: 'Failed to fetch emission details.' 
          });
        }
      },
      
      resetTdState: () => {
        set({
          tdLoading: false,
          tdSubmitLoading: false,
          tdError: null,
          tdDynamicFactors: [],
        });
      },

      submitTdFullForm: async (payload: any) => {
        const {
          customFactorValues,
          qtyInputs,
          reportingYearValue,
          selected,
          dynamicFactors,
          emissionSourceId,
        } = payload;

        if (!reportingYearValue || !emissionSourceId) {
          toast.error("Please fill all required fields (Year, Asset ID).");
          return;
        }
        if (
          !customFactorValues?.from_date ||
          !customFactorValues?.toDate ||
          !customFactorValues?.source_physical ||
          !customFactorValues?.source_service ||
          !customFactorValues?.location_specificity
        ) {
          toast.error("Please select Dates and all Specificity fields.");
          return;
        }

        set({ tdSubmitLoading: true, tdError: null });

        let manualInputId: string | null = null;
        try {
          const uniqueYearEmissions = getUniqueYearEmissions(
            dynamicFactors.emission_value_by_year || [{}]
          );
          const newCustomFactorValues = {
            ...customFactorValues,
            companyAssetIds: customFactorValues?.companyAssetIds || "",
          };

          const customFactorData = {
            ...newCustomFactorValues,
            specificFactor: false,
            emissionValueByYear: uniqueYearEmissions,
            emissionSourceId: emissionSourceId,
            quantityKeys: dynamicFactors?.qty_inputs || [],
            source: dynamicFactors?.source || {},
            source_type: "url",
          };

          const response = await Requests.S2.createCustomFactors([customFactorData]);

          if (response.success) {
            toast.success(response.data.message);
          } 
          else {
            if (response.response?.data?.existing_factors?.length > 0) {
              toast.info("Using existing factors.");
            } 
            else {
              throw new Error(response.response?.data?.message || response.message || "Step 1 Failed");
            }
          }
        } catch (error: any) {
            const msg = error.message || "Custom Factor Error";
            toast.error(`Custom Factor Error: ${msg}`);
            set({ tdSubmitLoading: false, tdError: msg });
            return;
        }

        try {
          const qtyinputs = qtyInputs?.qty_inputs || {};
          const newJsonValues = {
            activity: customFactorValues.activity,
            eFactors: customFactorValues?.eFactors || {},
            uom: customFactorValues?.uom || {},
            company_asset_id: customFactorValues?.companyAssetIds,
            emissionSourceId: emissionSourceId,
            asset_type_id: emissionSourceId,
            quantity: qtyinputs,
            input_type: "manual",
            evidence_uris: {},
            reporting_year: parseInt(reportingYearValue, 10),
            actual_data: selected == "actual",
            source_physical: customFactorValues?.source_physical || "",
            source_service: customFactorValues?.source_service || "",
            location_specificity: customFactorValues?.location_specificity || "",
            from_date: customFactorValues?.from_date,
            to_date: customFactorValues?.toDate || null,
          };

          const response = await Requests.S2.submitManualInputsForm(newJsonValues);
          
          if(response.success && response.data?.new_dataset?.id) {
            manualInputId = response.data.new_dataset.id; 
            toast.success("Manual input submitted successfully");
          } 
          else {
            throw new Error(response.response?.data?.message || response.message || "Step 2 Failed");
          }
        } catch (error: any) {
          const msg = error.message || "Manual Input Error";
          toast.error(`Manual Input Error: ${msg}`);
          set({ tdSubmitLoading: false, tdError: msg });
          return; 
        }

        if (manualInputId == null) {
          toast.error("Failed to get Dataset ID for confirmation.");
          set({ tdSubmitLoading: false });
          return;
        }

        try {
          const response = await Requests.S2.confirmInputs(manualInputId);

          if (response.success) {
            toast.success(response.data.message || "Inputs confirmed successfully");
          } else {
            throw new Error(response.response?.data?.error || response.message || "Step 3 Failed");
          }
        } catch (error: any) {
          const msg = error.message || "Confirmation Error";
          toast.error(`Confirmation Error: ${msg}`);
        } finally {
          set({ tdSubmitLoading: false });
        }
      },

      storeFilledTemplate: async () => {
        const {
          file,
          evidence,
          selectedAssetType,
          selectedLocation,
          selectedSourcePhysical,
          selectedSourceService,
          resetBatchForm,
        } = get();
        if (!file) return;
        set({ isSubmittingBatch: true });
        const formData = new FormData();
        formData.append("batch_file", file);
        evidence.forEach((evidenceFile: File) => {
          formData.append("evidence_files", evidenceFile);
        });
        try {
          await Requests.S2.storeFilledTemplate(
            formData,
            selectedAssetType || "",
            selectedLocation || "",
            selectedSourcePhysical || "",
            selectedSourceService || ""
          );
          toast.success("Batch input added successfully");
          await get().fetchBatchRecords(1);
          set({ currentPage: 1 });
          resetBatchForm();
        } catch (error: any) {
          const errorMessage =
            (error as any)?.response?.data?.message || "An error occurred";
          toast.error(errorMessage);
        } finally {
          set({ isSubmittingBatch: false });
        }
      },
      isStep2Complete: () => !!get().file,
      isStep3Complete: () => {
        const {
          selectedLocation,
          selectedSourcePhysical,
          selectedSourceService,
        } = get();
        return (
          !!selectedLocation &&
          !!selectedSourcePhysical &&
          !!selectedSourceService
        );
      },
      setSelectedAssetId: (assetId: number | string) => {
        set({ selectedAssetId: assetId });
        if (assetId) {
          get().fetchEmissionSourceData(assetId);
        } else {
          set({ emissionSourceData: null });
        }
      },
      setCurrentPage: (page: number) => {
        set({ currentPage: page });
      },
      clearError: () => {
        set({ error: null });
      },
      resetState: () => {
        set(initialState);
      },

      // --- AI Data Driven Actions (Refactored) ---
      setAiFiles: (files: File[]) => {
        set({ aiFiles: files });
      },

      handleRemoveAiFile: (indexToRemove: number) => {
        set((state: NetZeroState) => ({
          aiFiles: state.aiFiles.filter((_: File, idx: number) => idx !== indexToRemove),
        }));
      },

      fetchAiData: async () => {
        set({ isLoadingAiData: true, error: null });
        try {
          // Use the service class method
          const response = await Requests.PDFExtraction.getList(); 
          
          if (response.success && response.data) {
            set({
              aiData: (response.data as ExtractedDataItem[]) || [],
              isLoadingAiData: false,
            });
          } else {
            throw new Error(response.message || "Failed to fetch AI data");
          }
        } catch (error: any) {
          const errorMessage = error.message || "Failed to fetch AI data";
          set({ error: errorMessage, isLoadingAiData: false, aiData: [] });
          toast.error(errorMessage);
        }
      },

      deleteAiData: async (id: string | number) => {
        set({ isLoadingAiDelete: true, error: null });
        try {
          // Use the service class method
          const response = await Requests.PDFExtraction.deleteData(id); 
          
          if (response.success) {
            toast.success("AI data deleted successfully");
            set({ isLoadingAiDelete: false });
            await get().fetchAiData(); // Refresh data
          } else {
            throw new Error(response.message || "Failed to delete AI data");
          }
        } catch (error: any) {
          const errorMessage = error.message || "Failed to delete AI data";
          set({ error: errorMessage, isLoadingAiDelete: false });
          toast.error(errorMessage);
        }
      },

      updateAiData: async (
        updateData: BillingData,
        id: string | number
      ) => {
        if (!updateData) {
          toast.warning("No update data provided.");
          return;
        }
        set({ isLoadingAiUpdate: true, error: null });
        try {
          // Use the service class method
          const response = await Requests.PDFExtraction.updateData(id, updateData); 
          
          if (response.success) {
            toast.success("AI data updated successfully");
            set({ isLoadingAiUpdate: false });
            await get().fetchAiData(); // Refresh data
          } else {
            throw new Error(response.message || "Failed to update AI data");
          }
        } catch (error: any) {
          const errorMessage = error.message || "Failed to update AI data";
          set({ error: errorMessage, isLoadingAiUpdate: false });
          toast.error(errorMessage);
        }
      },

      uploadAiData: async () => {
        const { aiFiles } = get();
        if (!aiFiles || aiFiles.length === 0) {
          toast.warning("Please select PDF files to upload.");
          return;
        }

        set({ isLoadingAiUpload: true, error: null });
        const formData = new FormData();
        for (const file of aiFiles) {
          formData.append("files", file);
        }

        try {
          // Use the service class method
          const response = await Requests.PDFExtraction.uploadPdfs(formData); 
          
          if (response.success) {
            toast.success("AI data files uploaded successfully");
            set({ isLoadingAiUpload: false, aiFiles: [] }); // Clear files
            await get().fetchAiData(); // Refresh data
          } else {
            throw new Error(response.message || "Failed to upload AI files");
          }
        } catch (error: any) {
          const errorMessage = error.message || "Failed to upload AI files";
          set({ error: errorMessage, isLoadingAiUpload: false });
          toast.error(errorMessage);
        }
      },

      generateReport: async (reportingYear: string) => {
        set({ isLoadingReport: true, error: null, reportData: null });
        try {
          const response = await Requests.S2.generateReport(reportingYear);
          if (response.success && response.data) {
            set({
              reportData: response.data,
              isLoadingReport: false,
            });
            toast.success("Report Generated successfully");
          } else {
            throw new Error(response.message || "Failed to generate report");
          }
        } catch (error: any) {
          const errorMessage = error.message || "Failed to generate report";
          set({
            error: errorMessage,
            isLoadingReport: false,
            reportData: null,
          });
          toast.error(errorMessage);
        }
      },

      getReportHistory: async () => {
        set({ isLoadingReportHistory: true, error: null });
        try {
          const response = await Requests.S2.getReportHistory();
          if (response.success && response.data) {
            set({
              reportHistory: response.data,
              isLoadingReportHistory: false,
            });
          } else {
            throw new Error(response.message || "Failed to fetch report history");
          }
        } catch (error: any) {
          const errorMessage = error.message || "Failed to fetch report history";
          set({
            error: errorMessage,
            isLoadingReportHistory: false,
            reportHistory: null,
          });
          console.error("Error fetching report history:", error);
        }
      },
    }),
    {
      name: "net-zero-store", // Single store key
      storage: createJSONStorage(() => localStorage),
      // Only persist non-transient S2 data
      partialize: (state) => ({
        assetTypes: state.assetTypes,
        assetTypeDrop: state.assetTypeDrop,
        companyAssets: state.companyAssets,
        departments: state.departments,
        itemSpecificities: state.itemSpecificities,
        currentPage: state.currentPage,
        // The AI data and form states are transient and not persisted
      }),
    }
  )
);
