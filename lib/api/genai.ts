import { Request } from './request';


export interface GapIdentifiedAIPayload {
  processor: string; // should be "gap_identified"
  resources: {
    prompt: string;
    output_type: string;
  };
}

export class GenAI {
  // Add your GenAI API methods here
  // Example:
  async generateFindingsText(data: GapIdentifiedAIPayload) {
    const response = await Request.post(`/genai/process_request`,data);
    return response.data;
  }
}

export default GenAI;
