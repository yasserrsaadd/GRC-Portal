import Request from "./request";

class S3 {
  // Add your API methods here
  // Example:
  async getMitigationStrategyTypes() {
    const response = await Request.get('/s3/mitigation-strategy-types');
    return response.data;
  }
}

export default S3;
