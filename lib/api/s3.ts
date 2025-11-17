import type { IRisk } from '../types/integrated-risk-iro.types';
import type { CreateSurvey, SendEmailPayload } from '../types/questionnaire.types';
import type {
  CreateFeedback,
  CreateIncident,
  CreateInteraction,
  Feedback,
  Interaction,
} from '../types/stakeholder.types';
import Request from './request';

interface IS3 {
  getRisks(): Promise<any>;
  getRiskCategories(): Promise<any>;
  getAuditConrollerChart(): Promise<any>;
  getFindingsChart(): Promise<any>;
}
class S3 implements IS3 {
  async getAllRisks() {
    try {
      const response = await Request.get(`/risks`,null,{baseURL: 'https://portals3-staging-dwdwc5d6dnhyhpbb.uksouth-01.azurewebsites.net'});
      return response.data;
    } catch (error) {
      return error;
    }
  }

  async getRiskById(id: string) {
    try {
      const response = await Request.get(`/s3/risks/${id}`);
      return response.data;
    } catch (error) {
      return error;
    }
  }

  async updateRisk(id: string, data: any) {
    try {
      const response = await Request.patch(`/s3/risks/${id}`, data);
      return response;
    } catch (error) {
      return error;
    }
  }

  async createRisk(data: IRisk) {
    try {
      const res = await Request.post('/s3/risks', data);
      return res.data;
    } catch (error) {
      return error;
    }
  }

  async deleteRisk(id: string) {
    try {
      const response = await Request.delete(`/s3/risks/${id}`);
      return response;
    } catch (error) {
      return error;
    }
  }

  async getRiskDashboard() {
    try {
      const response = await Request.get('/s3/risks/analytics/dashboard');
      return response.data;
    } catch (error) {
      return error;
    }
  }
  async getMitigationStrategyTypes() {
    const response = await Request.get('/controls',null,{baseURL: 'https://portals3-staging-dwdwc5d6dnhyhpbb.uksouth-01.azurewebsites.net'});
    return response.data.data;
  }

  async getRisks() {
    const response = await Request.get('/s3/risk/topRisks');
    return response.data;
  }

  async getRiskCategories() {
    const response = await Request.get('/s3/risk/CategoriesStatistics');
    return response.data;
  }

  async getAuditConrollerChart() {
    const response = await Request.get('/s3/auditControls/controlsChart');
    return response.data;
  }

  async getFindingsChart() {
    const response = await Request.get('/s3/findings/findingsChart');
    return response.data;
  }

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

  async getAllAuditUniverse(page: number = 1, limit: number = 10) {
    const response = await Request.get(`/s3/audit-universe?page=${page}&limit=${limit}`);
    return response.data;
  }

  async getOneAuditUniverse(auditUniverseId: string) {
    const response = await Request.get(`/s3/audit-universe/${auditUniverseId}`);
    return response.data;
  }

  async deleteOneAuditUniverse(auditUniverseId: string) {
    const response = await Request.delete(`/s3/audit-universe/${auditUniverseId}`);
    return response.data;
  }

  async getAllConfigs(page: number = 1, limit: number = 100) {
    const response = await Request.get(`/s3/audit-universe/configure-fields?page=${page}&limit=${limit}`);
    return response.data;
  }

  async updateConfigField(configFieldId: string, data: { name: string; options: string[]; enabled: boolean }) {
    const response = await Request.patch(`/s3/audit-universe/configure-fields/${configFieldId}`, data);
    return response.data;
  }

  async createConfigField(data: { name: string; options: string[]; enabled: boolean }) {
    const response = await Request.post('/s3/audit-universe/configure-fields', data);
    return response.data;
  }

  async deleteConfigField(configFieldId: string) {
    const response = await Request.delete(`/s3/audit-universe/configure-fields/${configFieldId}`);
    return response.data;
  }

  async getRisksForSelection(page: number = 1, limit: number = 100) {
    const response = await Request.get(`/s3/risks?page=${page}&limit=${limit}`);
    return response.data;
  }

  async createAuditUniverse(data: {
    entityId: string;
    entityName: string;
    configuredFields: Record<string, string>;
    linkedRisks: string[];
    coverageStatus?: string;
  }) {
    const response = await Request.post('/s3/audit-universe', data);
    return response.data;
  }

  async updateAuditUniverse(auditUniverseId: string, data: {
    linkedRisks?: string[];
    coverageStatus?: string;
    riskLevel?: string;
    entityName?: string;
    configuredFields?: Record<string, string>;
  }) {
    const response = await Request.patch(`/s3/audit-universe/${auditUniverseId}`, data);
    return response.data;
  }
}

export default S3;
