import { create } from "zustand";
import { BillingData, ExtractedDataItem } from "../types/collect.types";
import Requests from "../api";
import { toast } from "sonner";

interface AiDataDrivenState {
  data: ExtractedDataItem[];
  loading: boolean;
  deleteLoading: boolean;
  updateLoading: boolean;
  uploadLoading: boolean;
  error: string | null;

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

  handleGetData: async () => {
    set({ loading: true, error: null });
    try {
      const response = await Requests.PDFExtraction.getList();

      if (response.success) {
        set({ data: (response.data as ExtractedDataItem[]) || [], loading: false });
      } else {
        console.log(response.message || "Failed to fetch data");
      }
    } catch (error: any) {
      console.error("Failed to get data:", error);
      const errorMessage = error.message || "Failed to fetch data";
      set({ error: errorMessage, loading: false, data: [] });
      toast.error(errorMessage);
    }
  },

  handleDeleteData: async (id: string | number) => {
    set({ deleteLoading: true, error: null });
    try {
      const response = await Requests.PDFExtraction.deleteData(id);

      if (response.success) {
        toast.success("Item deleted successfully");
        await get().handleGetData();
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

  handleUpdateData: async (updateData: BillingData, id: string | number) => {
    set({ updateLoading: true, error: null });
    try {
      const response = await Requests.PDFExtraction.updateData(id, updateData);

      if (response.success) {
        toast.success("Item updated successfully");
        await get().handleGetData();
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
      const response = await Requests.PDFExtraction.uploadPdfs(formData);

      if (response.success) {
        toast.success("Files uploaded successfully");
        await get().handleGetData();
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