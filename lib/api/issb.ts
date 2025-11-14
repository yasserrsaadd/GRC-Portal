import { Request } from './request';

export class ISSB {
  async getReports({limit, framework}: {limit: number; framework?: string}) {
    try {
      const response = await Request.get('/issb/api/v1/reports', { limit, framework });
      return response?.data?.reports || [];
    } catch (error) {
      console.error('[ISSB] Error fetching reports:', error);
      return [];
    }
  }

  async getReportById(reportId: string) {
    const response = await Request.get(`/issb/api/v1/reports/${reportId}`);
    return response.data.report;
  }

  async createReport({framework}: {framework: string}) {
    const response = await Request.post('/issb/api/v1/reports', 
      { framework },
    );
    return response.data.report;
  }

  async updateReportStatus(reportId: string, status: string) {
    const response = await Request.patch(`/issb/api/v1/reports/${reportId}`, { status });
    return response.data;
  }

  async generateReport({reportId, format}: {reportId: string; format: 'pdf' | 'docx'}) {
    const response = await Request.post(`/issb/api/v1/reports/${reportId}/generate-${format}`, { format });
    return response.data;
  }

  async createComment(topicId: string, commentText: string) {
    const response = await Request.post(`/issb/api/v1/topics/${topicId}/comments`, { comment_text: commentText });
    return response.data;
  }

  async addReviewer(topicId: string, userId: string) {
    const response = await Request.post(`/issb/api/v1/topics/${topicId}/reviewers`, { user_id: parseInt(userId) });
    return response.data;
  }

  async removeReviewer(topicId: string, userId: string) {
    const response = await Request.delete(`/issb/api/v1/topics/${topicId}/reviewers/${userId}`);
    return response.data;
  }

  async updateDueDate(topicId: string, formattedDate: string) {
    const response = await Request.patch(`/issb/api/v1/topics/${topicId}`, { due_date: formattedDate });
    return response;
  }

  async updateDoubleMaterialityUID(topicId: string, newUID: string) {
    const response = await Request.patch(`/issb/api/v1/topics/${topicId}`, { double_materiality_uid: newUID });
    return response;
  }

  async updateDisclosure(disclosureId: string, disclosureText: string) {
    const response = await Request.patch(`/issb/api/v1/disclosures/${disclosureId}`, { disclosure_text: disclosureText });
    return response.data;
  }

  async createEvidence(topicId: string, evidenceName: string, evidenceUrl: string, taggedUserIds: number[]) {
    const response = await Request.post(`/issb/api/v1/topics/${topicId}/evidences`, {
      evidence_name: evidenceName,
      evidence_url: evidenceUrl,
      tagged_user_ids: taggedUserIds,
    });
    return response.data;
  }

  async deleteEvidence(topicId: string, evidenceId: string) {
    const response = await Request.delete(`/issb/api/v1/topics/${topicId}/evidences/${evidenceId}`);
    return response.data;
  }

  // Quantitative Metrics
  async createQuantitativeMetric(topicId: string, metricName: string, currentValue: number, targetValue: number) {
    const response = await Request.post(`/issb/api/v1/topics/${topicId}/quantitative_metrics`, {
      metric_name: metricName,
      current_value: currentValue,
      target_value: targetValue,
    });
    return response.data;
  }

  async updateQuantitativeMetric(topicId: string, metricId: string, currentValue?: number, targetValue?: number) {
    const response = await Request.patch(`/issb/api/v1/topics/${topicId}/quantitative_metrics/${metricId}`, {
      current_value: currentValue,
      target_value: targetValue,
    });
    return response.data;
  }

  async deleteQuantitativeMetric(topicId: string, metricId: string) {
    const response = await Request.delete(`/issb/api/v1/topics/${topicId}/quantitative_metrics/${metricId}`);
    return response.data;
  }

  // Qualitative Metrics
  async createQualitativeMetric(topicId: string, metricName: string, currentValue: string, targetValue: string, status: string) {
    const response = await Request.post(`/issb/api/v1/topics/${topicId}/qualitative-metrics`, {
      metric_name: metricName,
      current_value: currentValue,
      target_value: targetValue,
      status,
    });
    return response.data;
  }

  async updateQualitativeMetric(topicId: string, metricId: string, currentValue?: string, targetValue?: string, status?: string) {
    const response = await Request.patch(`/issb/api/v1/topics/${topicId}/qualitative-metrics/${metricId}`, {
      current_value: currentValue,
      target_value: targetValue,
      status,
    });
    return response.data;
  }

  async deleteQualitativeMetric(topicId: string, metricId: string) {
    const response = await Request.delete(`/issb/api/v1/topics/${topicId}/qualitative-metrics/${metricId}`);
    return response.data;
  }

  async updateQualityAssurance(topicId: string, field: string, value: string) {
    const response = await Request.patch(`/issb/api/v1/topics/${topicId}/quality-assurance`, {
      [field]: value,
    });
    return response.data;
  }

}

export default ISSB;
