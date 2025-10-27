import { Request } from './request';

export class ISSB {
  async getReports({limit}: {limit: number}) {
    const response = await Request.get('/issb/api/v1/reports', { limit });
    return response.data.reports;
  }
}

export default ISSB;
