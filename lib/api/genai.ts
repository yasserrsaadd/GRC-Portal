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


export class GenAI {
  // Add your GenAI API methods here
  // Example:
  async generateFindingsText(data: GapIdentifiedAIPayload) {
    const response = await Request.post(`/genai/process_request`,data);
    return response.data;
  }
  async generateRCA(data: RCAGenerationPayload) {
    const response = await Request.post(`/genai/process_request`,data);
    return response.data;
  }
}

export default GenAI;
