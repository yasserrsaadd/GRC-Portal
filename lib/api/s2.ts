import { Request } from './request';

interface IS2 {
  getChartData(): Promise<any>;
}

class S2 implements IS2 {
  async getChartData() {
    const response = await Request.get('/s2/carbon-factors/get-charts-data');
    return response.data;
  }
}

export default S2;
