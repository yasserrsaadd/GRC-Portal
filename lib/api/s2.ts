import { Request } from './request';
import envConfig from '@/config';

interface IS2 {
  getChartData(): Promise<any>;
}

class S2 implements IS2 {
  // emissions overview : overview
  async getChartData() {
    const response = await Request.get('/s2/carbon-factors/get-charts-data');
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
}

export default S2;
