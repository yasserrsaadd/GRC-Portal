import envConfig from "@/config";
import axios, { AxiosInstance } from "axios";
import Cookies from "js-cookie";
import { ManualFormValues } from "../types/collect.types";
import { EmissionDetailsParams } from "../types/measure.types";

interface IS2 {
  getChartData(): Promise<any>;
}

class S2 implements IS2 {
  private baseURL: string;
  private axiosInstance: AxiosInstance;

  constructor() {
    if (!envConfig.S2_URL) {
      throw new Error("S2_URL is not defined in environment variables");
    }
    this.baseURL = envConfig.S2_URL;
    
    // Create axios instance for S2 API calls
    this.axiosInstance = axios.create({
      baseURL: this.baseURL,
      timeout: 30000,
    });
    
    // Add authentication interceptor
    this.axiosInstance.interceptors.request.use(
      (config) => {
        const accessToken = this.getAccessToken();
        if (accessToken) {
          config.headers = config.headers ?? {};
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error),
    );
  }

  private getAccessToken() {
    if (typeof window !== 'undefined') {
      const accessToken = Cookies.get("accessToken"); // Use js-cookie
            if (accessToken) {
              return accessToken;
            }
          }
    return null;
  }

  private getRequestConfig() {
    return {
      timeout: 30000, // 30 seconds
    };
  }

  async getChartData() {
    try {
      const response = await this.axiosInstance.get("/carbon-factors/get-charts-data");
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }
  async getAllAssetTypes(){
    try {
      const response = await this.axiosInstance.get("/carbon-factors/get-all-asset-types");
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }
  async getCompanyAssets (){
    try {
      const response = await this.axiosInstance.get("/carbon-factors/get-all-company-assets");
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }
    async getTableData (page: number, inputTypes: string){
      try {
        const response = await this.axiosInstance.get(
          `/admin/list-company-input-records?page=${page}&perPage=10`,
          {
            headers: {
              inputType: inputTypes,
            },
          }
        );
        return { data: response.data, success: true };
      } catch (error: any) {
        return { data: null, success: false, message: error.message };
      }
    }
  async getDepartmentProjects (){
    try {
      const response = await this.axiosInstance.get("/organizations/current/departments");
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }
    async getEmissionSources (assetId: number){
    try {
      const response = await this.axiosInstance.get("/carbon-factors/get-items-associated-with-company-asset", {
        headers: {
          "company-asset-id": assetId,
        }
      });
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }
  async getItemSpecificities (){
    try {
      const response = await this.axiosInstance.get("/carbon-factors/get_item_specificities");
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }
  async uploadEvidenceFiles(formData: ManualFormValues['file']) {
    try {
      const response = await this.axiosInstance.post(
        "/carbon-factors/upload_evidence_files",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }
  async submitManualInputForm(payload: any) {
    try {
      const response = await this.axiosInstance.post(
        "/carbon-factors/submit-manual-input-record",
        payload
      );
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async getTdAssetTypes() {
    try {
      const response = await this.axiosInstance.get("/carbon-factors/get-td-asset-types");
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message, response: error.response };
    }
  }

  async getEmissionResource(payload: any) {
    try {
      const response = await this.axiosInstance.post("/emission_resource", payload);
      // Pass status back, as original store logic checks it
      return { data: response.data, success: true, status: response.status };
    } catch (error: any) {
      return { data: null, success: false, message: error.message, response: error.response };
    }
  }

  async createCustomFactors(payload: any) {
    try {
      const response = await this.axiosInstance.post("/admin/create-custom-factors", payload);
      return { data: response.data, success: true };
    } catch (error: any) {
      // Pass full error response so store can check for 'existing_factors'
      return { data: null, success: false, message: error.message, response: error.response };
    }
  }

  async submitManualInputsForm(payload: any) {
    try {
      const response = await this.axiosInstance.post(
        "/carbon-factors/submit-manual-inputs-form",
        payload
      );
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message, response: error.response };
    }
  }

  async confirmInputs(datasetId: string) {
    try {
      const response = await this.axiosInstance.post(
        "/batch_inputs/confirm_inputs",
        {},
        { headers: { datasetId: datasetId } }
      );
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message, response: error.response };
    }
  }

  async storeFilledTemplate(formData: FormData, selectedAssetType: string, selectedLocation: string, selectedSourceService: string, selectedSourcePhysical: string) {
    try {
          const response = await this.axiosInstance.post(
            "/batch_inputs/process_batch_file",
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data",
                "Asset-Type": selectedAssetType,
                "Location-Specificity": selectedLocation,
                "Source-Service": selectedSourceService,
                "Source-Physical": selectedSourcePhysical,
              },
            }
          );
          return { data: response.data, success: true };
        } catch (error: any) {
          return { data: null, success: false, message: error.message };
        }
    }
    async getEmissionsOverview(){
      try {
        const response = await this.axiosInstance.get("/admin/get-emissions-overview");
        
        return { data: response.data, success: true };
      } catch (error: any) {
        return { data: null, success: false, message: error.message };
      }
    };
    async getEmissionsBreakdown(){
      try{
        const response = await this.axiosInstance.get("/admin/get-emissions-breakdown");
                
        return { data: response.data, success: true };
      } catch (error: any) {
        return { data: null, success: false, message: error.message };
      }
    }
    async getEmissionDetails ({ type, value }: EmissionDetailsParams) {
      try {
        const { data } = await this.axiosInstance.get(`/admin/get-emission-details?${type}=${value}`);
        return data;
      } catch (error) {
        console.error("Error fetching emissions data:", error);
        throw error;
      }
    };
    
    async get(url: string, config?: any) {
      try {
        const response = await this.axiosInstance.get(url, config);
        return { data: response.data, success: true };
      } catch (error: any) {
        return { data: null, success: false, message: error.message };
      }
    }
    
    async post(url: string, data?: any, config?: any) {
      try {
        const response = await this.axiosInstance.post(url, data, config);
        return { data: response.data, success: true };
      } catch (error: any) {
        return { data: null, success: false, message: error.message };
      }
    }
  }
    
export default S2;