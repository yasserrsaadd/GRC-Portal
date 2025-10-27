import { Request } from './request';

export class ISSB {
  async getReports({limit}: {limit: number}) {
    const response = await Request.get('/issb/api/v1/reports', { limit });
    return response.data.reports;
  }

  async createReport({framework, limit}: {framework: string; limit?: number}) {
    const response = await Request.post('/issb/api/v1/reports', 
      { framework },
      { params: { limit: limit || 1000 } }
    );
    return response.data.report;
  }

  async updateReportStatus(reportId: string, status: string) {
    const response = await Request.patch(`/api/v1/reports/${reportId}`, { status });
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

}

export default ISSB;
