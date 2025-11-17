import type { ManualFormValues } from "../types/collect.types";
import type { EmissionDetailsParams } from "../types/measure.types";
import Request from "./request";

interface IS2 {
  getChartData(): Promise<any>;
}

class S2 implements IS2 {

  // emission overview
  async getChartData() {
    const response = await Request.get("/s2/carbon-factors/get-charts-data");
    return response.data;
  }
  ///////////////
  // emissions review
  ///////////////
  //collected data
  async getCollectedData(inputType: string, page: number) {
    const response = await Request.get(
      `/s2/admin/list-company-input-records?page=${page ? page : '1'}&perPage=10&inputType=${inputType}`,
      undefined,
      { headers: { inputType } },
    );
    return response;
  }
  // data anomaly
  async getDataAnomaly() {
    const response = await Request.get(`/s2/admin/detect_quantity_anomalies`);
    return response;
  }
  // delete dataset
  async deleteDataset(datasetIds: string[]) {
    // const response = await Request.post(
    //   '/batch_inputs/delete_dataset',
    //   { dataset_ids: datasetIds },
    //   this.getRequestConfig(),
    // );
    const response = 'response';
    return response;
  }
  // get assets
  async getAssets() {
    const response = await Request.get('/s2/carbon-factors/get-all-asset-types');
    return response;
  }
  // approved dataset
  async approveDataset(RowId: string) {
    const response = await Request.post(
      '/s2/batch_inputs/confirm_inputs',
      undefined,
      {
        headers: {
          datasetId: RowId,
        },
      }
    );
    return response;
  }

  async getAllAssetTypes() {
    const response = await Request.get("/carbon-system/emission_sources");
    return response.data;
  }

  async getCompanyAssets() {
    const response = await Request.get("/carbon-system/assets/");
    return response.data;
  }

  async getTableData(page: number, inputTypes: string) {
    const response = await Request.get(
      `/carbon-system/manual_inputs?page=${page}&perPage=10&type=${inputTypes}`
    );
    return response.data;
  }

  async getDepartmentProjects() {
    const response = await Request.get(
      "/auth/api/v1/organizations/current/departments"
    );
    return response.data;
  }

  async getEmissionSources(assetId: number | string) {
    const response = await Request.get(`/carbon-system/emission_sources/${assetId}`);
    return response.data;
  }

  async getItemSpecificities() {
    const [locationsRes, physicalsRes, servicesRes] = await Promise.all([
      Request.get("/carbon-system/location_specificities/"),
      Request.get("/carbon-system/source_physicals/"),
      Request.get("/carbon-system/source_services/"),
    ]);

    const data = {
      location_specificity: locationsRes.data,
      source_physical: physicalsRes.data,
      source_service: servicesRes.data,
    };

    return data;
  }

  async uploadEvidenceFiles(formData: ManualFormValues["file"]) {
    const response = await Request.post(
      "/manual_inputs/upload_evidence_files",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
}
  async fetchItemSpecificities() {
    const response = await Request.get('/s2/carbon-factors/get_item_specificities');
    return response;
  }

  async fetchCompanyAssetsByType(companyAssetId: string) {
    const response = await Request.get(
      '/s2/carbon-factors/get-items-associated-with-company-asset',
      undefined,
      {
        headers: { 'company-asset-id': companyAssetId },
      },
    );
    return response;
  }

  async get_data_quality_score() {
    const response = await Request.get('/s2/admin/get_average_data_quality_score');
    return response;
  }

  async submitManualInputForm(payload: any) {
    const response = await Request.post("/manual_inputs", payload);
    return response.data;
  }

  async getTdAssetTypes() {
    const response = await Request.get("/carbon-system/carbon-factors/get-td-asset-types");
    return response.data;
  }

  async getEmissionResource(payload: any) {
    const response = await Request.post(
      "/carbon-system/carbon-factors/emission_resource",
      payload
    );
    return response.data;
  }

  async createCustomFactors(payload: any) {
    const response = await Request.post(
      "/carbon-system/admin/create-custom-factors",
      payload
    );
    return response.data;
  }

  async submitManualInputsForm(payload: any) {
    const response = await Request.post(
      "/carbon-system/carbon-factors/submit-manual-inputs-form",
      payload
    );
    return response.data;
  }

  async confirmInputs(datasetId: string) {
    const response = await Request.post(
      "/carbon-system/batch_inputs/confirm_inputs",
      {},
      { headers: { datasetId: datasetId } }
    );
    return response.data;
  }

  async storeFilledTemplate(
    formData: FormData,
    selectedAssetType: string,
    selectedLocation: string,
    selectedSourceService: string,
    selectedSourcePhysical: string
  ) {
    const response = await Request.post(
      "/carbon-system/batch_inputs/process_batch_file",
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
    return response.data;
  }

  async getEmissionsOverview() {
    const response = await Request.get("/carbon-system/admin/get-emissions-overview");
    return response.data;
  }

  async getEmissionsBreakdown() {
    const response = await Request.get("/carbon-system/admin/get-emissions-breakdown");
    return response.data;
  }

  async getEmissionDetails({ type, value }: EmissionDetailsParams) {
    const response = await Request.get(
      `/carbon-system/admin/get-emission-details?${type}=${value}`
    );
    return response.data;
  }

  async generateReport(reportingYear: string) {
    const response = await Request.post("/carbon-system/admin/generate_report", {
      reporting_year: reportingYear,
    });
    return response.data;
  }

  async getReportHistory() {
    const response = await Request.get("/carbon-system/admin/get_report_history");
    return response.data;
  }

  async get(url: string, config?: any) {
    const response = await Request.get(url, config);
    return response.data;
  }

  async post(url: string, data?: any, config?: any) {
    const response = await Request.post(url, data, config);
    return response.data;
  }
}

export default S2;