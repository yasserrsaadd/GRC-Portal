import { ControlEffectivenessAssessmentForm } from "../types/mitigation.types";
import Request from "./request";

export interface QuickCapAssignmentForm {
  title?: string;
  evaluation?: string;
  evidence?: any | null;
  finding_id?: string;
  due_at: string | Date | null;
  priority: string | undefined;
  owner_id: number | string| undefined;
  id?: number | undefined;
  status?: string | undefined
}

export interface RemediationStatusUpdate {
  remediation_ids: number[];
  status?: string;
}

interface FindingFormData {
  title: string;
  description: string;
  evaluation_id: string;
  owner_id?: string | number | undefined;
  evidence?: any | null;
  gap: string;
  riskLevel: string;
  recommendations: string;
  remediation_actions: string;
  status: string;
  due_date: string;
}



interface EngagementResponse {
  data: any; // Specify the correct type here
  message: string;
  success: boolean;
}
class Audit {
  // Add your API methods here
  // Example:
  async generalGet(apiName: string) {
    try {
      const response = await Request.get(`/audit-management/${apiName}`);
      return response.data;
    } catch (error) {
      console.error("Error in generalGet:", error);
      return error
    }
  }

  async generalDelete(apiName  : string, id: number | string) {
    const response = await Request.delete(`/audit-management/${apiName}/${id}`);
    return response;
  }
  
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


  async updateRemediationData(id: number,data: QuickCapAssignmentForm) {
    const response = await Request.patch(`/audit-management/remediations/${id}`,data);
    return response.data;
  }

  
  async deleteRemediations(data: RemediationStatusUpdate) {
    const response = await Request.post(`/audit-management/remediations/bulk/delete`,data);
    return response.data;
  }
  
  async createFinding(data: FindingFormData) {
    try {
      const response = await Request.post(`/audit-management/findings`, data);
      return response.data;
    } catch (error) {
      return error;
    }
  }
  
  async createWorkPaper(data: FormData) {
    try {
      const response = await Request.post(`/audit-management/working-papers`, data);
      return response.data;
    } catch (error) {
      return error;
    }
  }
  
  async getWorkPaper() {
    try {
      const response = await Request.get(`/audit-management/working-papers`);
      return response.data;
    } catch (error) {
      return error;
    }
  }
  
  async getFinding() {
    const response = await Request.get(`/audit-management/findings`);
    return response.data;
  }
  
  async getRelatedStrategiesData() {
    const response = await Request.get(`/audit-management/evaluations`);
    return response.data;
  }

  async createEngagement(data: any): Promise<EngagementResponse> {
    const response = await Request.post(`/audit-management/engagements`, data);
    return response as EngagementResponse;
  }

  async getEngagement(params: any) {
    try {
      const response = 
      await Request.get(`/audit-management/${params}`);
      return response.data;
    } catch (error) {
      return error;
    }
  }

  async getAiInsights() {
    try {
      const response = 
      await Request.get(`/audit-management/suggestions/engagements`);
      return response.data;
    } catch (error) {
      return error;
    }
  }

  async createEngagementWithAISuggestion(data: any) {
    try {
      const response = 
      await Request.post(`/audit-management/engagements/bulk`,data);
      return response;
    } catch (error) {
      return error;
    }
  }

  async updateEngagement(data: any,id: number | string) {
    try {
      const response = 
      await Request.patch(`/audit-management/engagements/${id}`,data);
      return response.data;
    } catch (error) {
      return error;
    }
  }


  async createEvaluation(data: FormData) {
    try {
      const response = 
      await Request.post(`/audit-management/evaluations`,data);
      return response.data;
    } catch (error) {
      return error;
    }
  }

  async getMitigationStrategyTypes() {
    try {
      const response = await Request.get(`/audit-management/mitigation-strategy-types`);
      return response.data;
    } catch (error) {
      return error;
    }
  }

  // *********************** Plans ********************************* \\
  async createPlan(data: any) {
    try {
      const response = await Request.post(`/audit-management/plans`, data);
      return response.data;
    } catch (error) {
      return error;
    }
  }
  
  
  async duplicatePlan(id: number | string) {
    try {
      const response = await Request.post(`/audit-management/plans/${id}/duplicate`);
      return response.data;
    } catch (error) {
      return error;
    }
  }


  async updatePlan(data: any, id: number | string) {
    try {
      const response = await Request.patch(`/audit-management/plans/${id}`, data);
      return response.data;
    } catch (error) {
      return error;
    }
  }
      // *********************** Plans ********************************* \\

        
  async createMitigationStrategy(data:ControlEffectivenessAssessmentForm) {
    try {
      const response = await Request.post(`/audit-management/controls`, data);
      return response.data;
    } catch (error) {
      return error;
    }
  }
}

export default Audit;
