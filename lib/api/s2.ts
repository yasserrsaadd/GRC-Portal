import { ManualFormValues } from "../types/collect.types";
import { EmissionDetailsParams } from "../types/measure.types";
import Request from "./request";

interface IS2 {
  getChartData(): Promise<any>;
}

class S2 implements IS2 {

  // emission overview
  async getChartData() {
    const response = await Request.get('/s2/carbon-factors/get-charts-data');
    return response.data;
  }

  async getAllAssetTypes() {
    try {
      const response = await Request.get('/s2/carbon-factors/get-all-asset-types');
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async getCompanyAssets() {
    try {
      const response = await Request.get('/s2/carbon-factors/get-all-company-assets');
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async getTableData(page: number, inputTypes: string) {
    try {
      const response = await Request.get(
        `/s2/admin/list-company-input-records?page=${page}&perPage=10`,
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

  async getDepartmentProjects() {
    try {
      const response = await Request.get('/auth/api/v1/organizations/current/departments');
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }
  async getEmissionSources(assetId: number) {
    try {
      const response = await Request.get('/s2/carbon-factors/get-items-associated-with-company-asset', {
        headers: {
          "company-asset-id": assetId,
        }
      });
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async getItemSpecificities() {
    try {
      const response = await Request.get('/s2/carbon-factors/get_item_specificities');
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async uploadEvidenceFiles(formData: ManualFormValues['file']) {
    try {
      const response = await Request.post(
        '/s2/carbon-factors/upload_evidence_files',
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
      const response = await Request.post(
        '/s2/carbon-factors/submit-manual-input-record',
        payload
      );
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async getTdAssetTypes() {
    try {
      const response = await Request.get('/s2/carbon-factors/get-td-asset-types');
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message, response: error.response };
    }
  }

  async getEmissionResource(payload: any) {
    try {
      const response = await Request.post('/s2/carbon-factors/emission_resource', payload);
      return { data: response.data, success: true, status: (response as any).status };
    } catch (error: any) {
      return { data: null, success: false, message: error.message, response: error.response };
    }
  }

  async createCustomFactors(payload: any) {
    try {
      const response = await Request.post('/s2/admin/create-custom-factors', payload);
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message, response: error.response };
    }
  }

  async submitManualInputsForm(payload: any) {
    try {
      const response = await Request.post(
        '/s2/carbon-factors/submit-manual-inputs-form',
        payload
      );
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message, response: error.response };
    }
  }

  async confirmInputs(datasetId: string) {
    try {
      const response = await Request.post(
        '/s2/batch_inputs/confirm_inputs',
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
      const response = await Request.post(
        '/s2/batch_inputs/process_batch_file',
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

  async getEmissionsOverview() {
    try {
      const response = await Request.get('/s2/admin/get-emissions-overview');

      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  };

  async getEmissionsBreakdown() {
    try {
      const response = await Request.get('/s2/admin/get-emissions-breakdown');

      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async getEmissionDetails({ type, value }: EmissionDetailsParams) {
    try {
      const { data } = await Request.get(`/s2/admin/get-emission-details?${type}=${value}`);
      return data;
    } catch (error) {
      console.error("Error fetching emissions data:", error);
      throw error;
    }
  };

  async generateReport(reportingYear: string) {
    try {
      const response = await Request.post('/s2/admin/generate_report', {
        reporting_year: reportingYear,
      });
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async getReportHistory() {
    try {
      const response = await Request.get('/s2/admin/get_report_history');
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async get(url: string, config?: any) {
    try {
      const response = await Request.get(url, config);
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async post(url: string, data?: any, config?: any) {
    try {
      const response = await Request.post(url, data, config);
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async getAssessment() {
    try {
      const response = await Request.get('https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/get-assessment');
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async getStrategies() {
    try {
      const response = await Request.get('https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies');
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async strategiesBulkUpdateStatus({ strategy_ids, status }: { strategy_ids: (string | number)[], status: string }) {
    try {
      const response = await Request.patch(
        "https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/bulk-update-status",
        {
          strategy_ids,
          status
        }
      );
      return { data: response.data, success: true, message: "Status updated successfully" };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async strategiesBulkDelete({ strategy_ids }: { strategy_ids: (string | number)[] }) {
    try {
      const response = await Request.post(
        "https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/bulk-delete",
        {
          strategy_ids
        }
      )
      return { data: response.data, success: true, message: "Deleted successfully" };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async updateStrategy({ formData, strategy_id }: { formData: (any), strategy_id: (string | number) }) {
    try {
      const response = await Request.put(
        `https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/${strategy_id}`,
        {
          formData
        }
      )
      return { data: response.data, success: true, message: "Updated successfully" };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async getSingleStrategy({strategy_id} : {strategy_id: (string | number)}){
    try {
      const response = await Request.get(`https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/${strategy_id}`)
      return { data: response.data, success: true, message: "Done Getting Data!" };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }
  
  async updateTaskToCompleted({strategy_id, task_id} : {strategy_id : (string | number), task_id: (string | number)}){
    try {
      const response = await Request.put(
        `https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/${strategy_id}/tasks/${task_id}`,
        {
          status: "COMPLETED"
        }
      )
      return { data: response.data, success: true, message: "Updated successfully" };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async deleteTask({strategy_id, task_id} : {strategy_id : (string | number), task_id: (string | number)}){
   try {
     const response = await Request.post(
      `https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/${strategy_id}/tasks/delete`, 
      {
        task_ids: [task_id]
      }
    )
     return { data: response.data, success: true, message: "Deleted successfully" };
   } catch (error: any) {
     return { data: null, success: false, message: error.message };
   }
  }

  async updateTask({strategy_id, task_id, due_date, description, assignees} : {strategy_id : (string | number), task_id: (string | number), assignees: (string[]), description: (string), due_date: (string | number)}){
    try {
      const response = await Request.put(
        `https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/${strategy_id}/tasks/${task_id}`,
        {
          assignees: assignees,
          description: description,
          due_date: due_date
        }
      ) 
      return { data: response.data, success: true, message: "Updated successfully" };

    } catch (error: any) {
      
    }
  }

}

export default S2;