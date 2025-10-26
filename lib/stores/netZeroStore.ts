"use client";

import Requests from "@/lib/api"; // Ensure this path is correct
import type {
  NetZeroState, // Import the unified state
  AssetType,
  CompanyAsset,
  DepartmentProject,
  EmissionSourceData,
  ManualFormValues,
  PaginatedManualData,
  Specificity,
  BillingData, // NEW: Import AI type
  ExtractedDataItem, // NEW: Import AI type
} from "@/lib/types/collect.types"; // Ensure this path is correct
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { toast } from "sonner";
import { boolean } from "zod";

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
  selectedAssetId: null,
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
};

export const useNetZeroStore = create<NetZeroState>()(
  persist(
    (set, get) => ({
      ...initialState,

      // --- Net Zero Actions (Existing) ---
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
          const response = await Requests.S2.getItemSpecificities();
          if (response.success && response.data) {
            set({
              itemSpecificities: response.data,
              isLoadingSpecificities: false,
            });
          } else {
            throw new Error(
              response.message || "Failed to fetch item specificities"
            );
          }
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
      fetchEmissionSourceData: async (assetId: number) => {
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
          const { data: evidenceUris } =
            await Requests.S2.uploadEvidenceFiles(formValues.file);
          const state = get();
          const companyAsset = state.companyAssets.find(
            (asset: CompanyAsset) => asset.assetName === formValues.assets
          );
          if (!companyAsset) {
            throw new Error("Selected company asset could not be found");
          }
          const payload = {
            from_date:
              typeof formValues.fromDate === "string"
                ? formValues.fromDate
                : formValues.fromDate.toISOString(),
            to_date:
              typeof formValues.toDate === "string"
                ? formValues.toDate
                : formValues.toDate.toISOString(),
            activity: formValues.activity || {},
            eFactors: formValues.eFactors || {},
            uom: formValues.uom || {},
            asset_type_id: state.emissionSourceData?.emissionSourceId,
            company_asset_id: companyAsset.id,
            department_project_id: parseInt(formValues.departmentProject),
            quantity: formValues.quantity || {},
            reporting_year:
              typeof formValues.reportingYear === "number"
                ? formValues.reportingYear
                : parseInt(formValues.reportingYear.toString()) || null,
            evidence_uris: evidenceUris || [],
            additionalPayload: formValues.additionalPayload || null,
            source_physical: formValues.source_physical,
            source_service: formValues.source_service,
            location_specificity: formValues.location_specificity,
            asset_type_name: formValues.assetsType,
            actual_data: formValues.actual_data === "actual",
            input_type: "manual",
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
          // Use the new S2 service method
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

      /**
       * Fetches the dynamic form factors based on user selections.
       */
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
          
          // Use the new S2 service method (replaces Requests.customFactor.post)
          const response = await Requests.S2.getEmissionResource(payload);

          if (response.success && response.status == 200) {
            set({ tdDynamicFactors: response.data, tdLoading: false });
          } else {
             // Handle non-200 success or explicit failure
            const errorMsg = response.message || "Failed to fetch dynamic factors";
            set({ tdDynamicFactors: [], tdLoading: false, tdError: errorMsg });
          }
        } catch (error: any) {
          // The new service method passes the full error response
          const errorMessage =
            error.response?.data?.error ||
            error.response?.data?.message ||
            error.message ||
            "An error occurred while fetching data.";
          set({ tdError: errorMessage, tdLoading: false, tdDynamicFactors: [] });
        }
      },

      /**
       * Resets all T&D form-related state in the store.
       */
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

          // Use the new S2 service method
          const response = await Requests.S2.createCustomFactors([customFactorData]);

          if (response.success) {
            toast.success(response.data.message);
          } 
          else {
             // Check for the "existing_factors" case from the original logic
            if (response.response?.data?.existing_factors?.length > 0) {
              toast.info("Using existing factors.");
            } 
            else {
               // Throw a specific error if it's not the "existing_factors" case
              throw new Error(response.response?.data?.message || response.message || "Step 1 Failed");
            }
          }
        } catch (error: any) {
            const msg = error.message || "Custom Factor Error";
            toast.error(`Custom Factor Error: ${msg}`);
            set({ tdSubmitLoading: false, tdError: msg });
            return; // Stop the flow
        }

        // --- Step 2: Submit Manual Input ---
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

          // Use the new S2 service method
          const response = await Requests.S2.submitManualInputsForm(newJsonValues);
          
          if(response.success && response.data?.new_dataset?.id) {
            manualInputId = response.data.new_dataset.id; // Get the ID for Step 3
            toast.success("Manual input submitted successfully");
          } 
          else {
            throw new Error(response.response?.data?.message || response.message || "Step 2 Failed");
          }
        } catch (error: any) {
          const msg = error.message || "Manual Input Error";
          toast.error(`Manual Input Error: ${msg}`);
          set({ tdSubmitLoading: false, tdError: msg });
          return; // Stop the flow
        }

        // --- Step 3: Confirm Inputs ---
        if (manualInputId == null) {
          toast.error("Failed to get Dataset ID for confirmation.");
          set({ tdSubmitLoading: false });
          return;
        }

        try {
          // Use the new S2 service method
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
      setSelectedAssetId: (assetId: number | null) => {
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
