import Request from './request';

class QaManagement {
  //GIAS
  async getGIASFramework() {
    const response = await Request.get('/decision-sight/qaip-gias/framework');
    return response.data;
  }

  async getGIASAssessments() {
    const response = await Request.get('/decision-sight/qaip-gias/assessments');
    return response.data;
  }

  async submitAssessment(assessment: any) {
    const response = await Request.post(`/decision-sight/qaip-gias/assessments/submit`, assessment);
    return response.data;
  }

  async getGIASAssessmentById(id: number) {
    const response = await Request.get(`/decision-sight/qaip-gias/assessments/${id}`);
    return response.data;
  }

  //submit and calc
  async updateGIASAssessmentById(updatedAssessment: any, id: number) {
    const response = await Request.post(
      `/decision-sight/qaip-gias/assessments/${id}/submit`,
      updatedAssessment,
    );
    return response.data;
  }

  // update like save a draft no calc
  async updateGIASAssessment(updatedAssessment: any, id: number) {
    const response = await Request.put(
      `/decision-sight/qaip-gias/assessments/${id}`,
      updatedAssessment,
    );
    return response.data;
  }

  //CPA
  async getCPAFramework() {
    const response = await Request.get('/decision-sight/qaip-cpa/framework');
    return response.data;
  }

  async getCPAAssessments() {
    const response = await Request.get('/decision-sight/qaip-cpa/assessments');
    return response.data;
  }

  async getCPAAssessmentById(id: number) {
    const response = await Request.get(`/decision-sight/qaip-cpa/assessments/${id}`);
    return response.data;
  }

  async submitCpaAssessment(assessment: any) {
    const response = await Request.post(`/decision-sight/qaip-cpa/assessments/submit`, assessment);
    return response.data;
  }

  //submit and calc
  async updateCpaAssessmentById(updatedAssessment: any, id: number) {
    const response = await Request.post(
      `/decision-sight/qaip-cpa/assessments/${id}/submit`,
      updatedAssessment,
    );
    return response.data;
  }

  //Report
  async getLastAssessment() {
    const response = await Request.get('/decision-sight/qaip/assessments/last');
    return response.data;
  }
}

export default QaManagement;
