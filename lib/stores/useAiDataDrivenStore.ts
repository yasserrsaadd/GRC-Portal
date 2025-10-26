import { create } from "zustand";
import { BillingData, ExtractedDataItem } from "../types/collect.types";
import Requests from "../api"; // This should export your service instances, e.g., { pdfExtract: new PDFExtraction() }
import { toast } from "sonner"; // Added for user feedback

// Define the shape of the store's state
interface AiDataDrivenState {
  data: ExtractedDataItem[];
  loading: boolean; // For initial get
  deleteLoading: boolean;
  updateLoading: boolean;
  uploadLoading: boolean;
  error: string | null;

  // Define the actions
  handleGetData: () => Promise<void>;
  handleDeleteData: (id: string | number) => Promise<void>;
  handleUpdateData: (
    updateData: BillingData,
    id: string | number
  ) => Promise<void>;
  handleUploadData: (files: File[]) => Promise<void>;
}

export const useAiDataDrivenStore = create<AiDataDrivenState>((set, get) => ({
  // --- STATE ---
  data: [],
  loading: false,
  deleteLoading: false,
  updateLoading: false,
  uploadLoading: false,
  error: null,

  // --- ACTIONS ---

  /**
   * Fetches the list of data and updates the store.
   */
  handleGetData: async () => {
    set({ loading: true, error: null });
    try {
      // Correctly call the service instance method
      const response = await Requests.PDFExtraction.getList();

      if (response.success) {
        set({ data: (response.data as ExtractedDataItem[]) || [], loading: false });
      } else {
        throw new Error(response.message || "Failed to fetch data");
      }
    } catch (error: any) {
      console.error("Failed to get data:", error);
      const errorMessage = error.message || "Failed to fetch data";
      set({ error: errorMessage, loading: false, data: [] });
      toast.error(errorMessage);
    }
  },

  /**
   * Deletes an item by ID and then refreshes the data list.
   */
  handleDeleteData: async (id: string | number) => {
    set({ deleteLoading: true, error: null });
    try {
      // Correctly call the service instance method
      const response = await Requests.PDFExtraction.deleteData(id);

      if (response.success) {
        toast.success("Item deleted successfully");
        await get().handleGetData(); // Refresh data list
      } else {
        throw new Error(response.message || "Failed to delete item");
      }
    } catch (error: any) {
      console.error("Failed to delete data:", error);
      const errorMessage = error.message || "Failed to delete item";
      set({ error: errorMessage });
      toast.error(errorMessage);
    } finally {
      set({ deleteLoading: false });
    }
  },

  /**
   * Updates an item by ID and then refreshes the data list.
   */
  handleUpdateData: async (updateData: BillingData, id: string | number) => {
    set({ updateLoading: true, error: null });
    try {
      // Correctly call the service instance method
      const response = await Requests.PDFExtraction.updateData(id, updateData);

      if (response.success) {
        toast.success("Item updated successfully");
        await get().handleGetData(); // Refresh data list
      } else {
        throw new Error(response.message || "Failed to update item");
      }
    } catch (error: any) {
      console.error("Failed to update data:", error);
      const errorMessage = error.message || "Failed to update item";
      set({ error: errorMessage });
      toast.error(errorMessage);
    } finally {
      set({ updateLoading: false });
    }
  },

  /**
   * Uploads files and then refreshes the data list.
   */
  handleUploadData: async (files: File[]) => {
    if (!files || files.length === 0) {
      toast.warning("No files selected to upload.");
      return;
    }
    set({ uploadLoading: true, error: null });
    const formData = new FormData();
    for (const file of files) {
      formData.append("files", file);
    }

    try {
      // Correctly call the service instance method
      const response = await Requests.PDFExtraction.uploadPdfs(formData);

      if (response.success) {
        toast.success("Files uploaded successfully");
        await get().handleGetData(); // Refresh data list
      } else {
        throw new Error(response.message || "Failed to upload files");
      }
    } catch (error: any) {
      console.error("Failed to upload data:", error);
      const errorMessage = error.message || "Failed to upload files";
      set({ error: errorMessage });
      toast.error(errorMessage);
    } finally {
      set({ uploadLoading: false });
    }
  },
}));