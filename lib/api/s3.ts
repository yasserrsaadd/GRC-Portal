import { CreateInteraction, Interaction } from '../types/stakeholder.types';
import Request from './request';

class S3 {
  // Add your API methods here
  // Example:
  // async getData() {
  //   const response = await Request.get('/s3');
  //   return response.data;
  // }

  //Stakeholder

  async getAnalytics() {
    const response = await Request.get('/s3/stakeholder-interactions/analysis');
    return response.data;
  }

  async getDashboardInfo() {
    const response = await Request.get('/s3/stakeholder-interactions/info');
    return response.data;
  }

  async getInteractions() {
    const response = await Request.get('/s3/stakeholder-interactions');
    return response.data;
  }

  async createInteraction(interactionData: CreateInteraction) {
    const response = await Request.post('/s3/stakeholder-interactions', interactionData);
    return response.data;
  }

  async updateInteraction(interactionId: string, updateData: Partial<Interaction>) {
    const response = await Request.patch(
      `/s3/stakeholder-interactions/${interactionId}`,
      updateData,
    );
    return response.data;
  }
}

export default S3;
