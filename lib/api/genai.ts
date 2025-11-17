import type { Initiative } from '@/app/(hub)/strategy-management/context';
import { Request } from './request';

export interface GapIdentifiedAIPayload {
  processor: string; // should be "gap_identified"
  resources: {
    prompt: string;
    output_type: string;
  };
}

export interface RCAGenerationPayload {
  processor: string; // should be "rca"
  resources: {
    related_mitigation: string;
    gap_dentified: string;
    status: string;
    due_date: string;
    recommendations: string;
    management_actions: string;
  };
}

export interface GenerateStrategiesPayload {
  processor: string; // should be "strategy_management_strategies"
  resources: {
    org_info: {
      company_name: string;
      annual_revenue_total: number;
    };
    recent_data: Initiative[];
  };
}

export interface GenerateStrategiesResponse {
  ai_response: {
    strategies: Initiative[];
  };
}

export interface Milestone {
  id?: number;
  phase?: string;
  title?: string;
  status: 'Completed' | 'In Progress' | 'Pending';
  targetDate?: string;
  due_date?: string;
}

export interface GenerateMilestonesPayload {
  processor: string; // should be "strategy_management_milestones"
  resources: {
    org_info: {
      company_name: string;
      annual_revenue_total: number;
    };
    recent_data: Milestone[];
  };
}

export interface GenerateMilestonesResponse {
  ai_response: {
    milestones: Milestone[];
  };
}


export class GenAI {
  async generateFindingsText(data: GapIdentifiedAIPayload) {
    const response = await Request.post(`/genai/process_request`, data);
    return response.data;
  }
  
  async generateRCA(data: RCAGenerationPayload) {
    const response = await Request.post(`/genai/process_request`, data);
    return response.data;
  }
  
  async generateStrategies(data: GenerateStrategiesPayload) {
    const response = await Request.post<GenerateStrategiesResponse>(`/genai/process_request`, data);
    return response.data;
  }

  async generateMilestones(data: GenerateMilestonesPayload) {
    const response = await Request.post<GenerateMilestonesResponse>(`/genai/process_request`, data);
    return response.data;
  }
}

export default GenAI;
