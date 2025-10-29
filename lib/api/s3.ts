import { CreateSurvey, SendEmailPayload } from '../types/questionnaire.types';
import {
  CreateFeedback,
  CreateIncident,
  CreateInteraction,
  Feedback,
  Interaction,
} from '../types/stakeholder.types';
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

  async getIncidents() {
    const response = await Request.get('/s3/stakeholder-interactions/incidents');
    return response.data;
  }

  async createIncident(incidentData: CreateIncident) {
    const response = await Request.post('/s3/stakeholder-interactions', incidentData);
    return response.data;
  }

  async getFeedbacksOverview() {
    const response = await Request.get('/s3/feedbacks/overview');
    return response.data;
  }

  async getFeedbacks() {
    const response = await Request.get('/s3/feedbacks');
    return response.data;
  }

  async createFeedback(feedbackData: CreateFeedback) {
    const response = await Request.post('/s3/feedbacks', feedbackData);
    return response.data;
  }

  async updateFeedback(feedbackId: string, updateData: Partial<Feedback>) {
    const response = await Request.patch(`/s3/feedbacks/${feedbackId}`, updateData);
    return response.data;
  }

  async getSurveys() {
    const response = await Request.get('/s3/surveys');
    return response.data;
  }

  async createSurvey(surveyData: CreateSurvey) {
    const response = await Request.post('/s3/surveys', surveyData);
    return response.data;
  }

  async getSurveyResponses(surveyId: string) {
    const response = await Request.get(`/s3/surveys/${surveyId}/responses`);
    return response.data;
  }

  async getSurveyAnalytics(surveyId: string) {
    const response = await Request.get(`/s3/analytics/${surveyId}/completion`);
    return response.data;
  }

  async generateSurveyLink(surveyId: string, expiresIn: { duration: number; unit: string }) {
    const response = await Request.post(`/s3/survey/${surveyId}/generate-link`, expiresIn);
    return response.data;
  }

  async sendEmailInvitations(payload: SendEmailPayload) {
    const response = await Request.post('/s3/support/send', payload);
    return response.data;
  }
}

export default S3;
