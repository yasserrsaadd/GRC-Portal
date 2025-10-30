import Request from './request';

interface IS3 {
  getRisks(): Promise<any>;
  getRiskCategories(): Promise<any>;
  getAuditConrollerChart(): Promise<any>;
  getFindingsChart(): Promise<any>;
}
class S3 implements IS3 {
  // Add your API methods here
  // Example:
  // async getData() {
  //   const response = await Request.get('/s3');
  //   return response.data;
  // }

  async getRisks() {
    const response = await Request.get('/s3/risk/topRisks');
    return response.data;
  }

  async getRiskCategories() {
    const response = await Request.get('/s3/risk/CategoriesStatistics');
    return response.data;
  }

  async getAuditConrollerChart() {
    const response = await Request.get('/s3/auditControls/controlsChart');
    return response.data;
  }

  async getFindingsChart() {
    const response = await Request.get('/s3/findings/findingsChart');
    return response.data;
  }
}

export default S3;
