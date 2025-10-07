import Request from "./request";

export interface QuickCapAssignmentForm {
  title?: string;
  description?: string;
  evidence?: any | null;
  finding_id?: string;
  due_at: string;
  priority: string;
  owner_id: string;
  id?: number | string;
  status?: string;
}

export interface RemediationStatusUpdate {
  remediation_ids: number[];
  status?: string;
}


class Audit {
  // Add your API methods here
  // Example:
  async getFinings() {
    const response = await Request.get('/audit-management/findings');
    return response.data;
  }


  async getUsers() {
    const response = await Request.get('/audit-management/suggestions/users');
    return response.data;
  }


  async createRemediation(data: QuickCapAssignmentForm,queryParams?: string) {
    const response = await Request.post(`/audit-management/remediations${queryParams}`, data);
    return response.data;
  }


  async getRemediation(queryParams?: string) {
    const response = await Request.get(`/audit-management/remediations${queryParams || ''}`);
    return response.data;
  }
  
  
  async updateRemediationStatus(data: RemediationStatusUpdate) {
    const response = await Request.put(`/audit-management/remediations/bulk/status`,data);
    return response.data;
  }


  // async updateRemediationData(data: RemediationStatusUpdate) {
  //   const response = await Request.patch(`/audit-management/remediations/bulk/status`,data);
  //   return response.data;
  // }

  
  async deleteRemediations(data: RemediationStatusUpdate) {
    const response = await Request.post(`/audit-management/remediations/bulk/delete`,data);
    return response.data;
  }
  
}

export default Audit;
