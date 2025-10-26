import axios, { AxiosInstance } from "axios";
import Cookies from "js-cookie"; // Make sure this is imported
import { BillingData } from "../types/collect.types"; // Adjust path as needed

// Assume PDF_EXTRACTION_BASE_URL is defined (e.g., from envConfig)
const PDF_EXTRACTION_BASE_URL = "https://pdf-extraction-staging.azurewebsites.net"; 

class PDFExtraction {
  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: PDF_EXTRACTION_BASE_URL,
      timeout: 30000,
      withCredentials: true, // Set this at the instance level
    });

    this.axiosInstance.interceptors.request.use(
      (config) => {
        const token = Cookies.get("level_user_token");
        if (token) {
          config.headers = config.headers ?? {};
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
  }

  async getList() {
    try {
      const response = await this.axiosInstance.get("/list");
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async deleteData(id: string | number) {
    try {
      const response = await this.axiosInstance.delete(`/delete/${id}`);
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async updateData(id: string | number, data: BillingData) {
    try {
      const response = await this.axiosInstance.patch(`/update/${id}`, { data });
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async uploadPdfs(formData: FormData) {
    try {
      const response = await this.axiosInstance.post("/submit_pdfs", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }
}

export default PDFExtraction;