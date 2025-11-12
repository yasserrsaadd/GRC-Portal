import { Request } from './request';

export class PolicyManagement {
  // ============= POLICIES =============
  async getPolicies() {
    const response = await Request.get('/policy-management/policies');
    return response;
  }

  async getPolicy(policyId: number) {
    const response = await Request.get(`/policy-management/policies/${policyId}`);
    return response.data?.policy || null;
  }

  async createPolicy({title, description, type, category, department, compliance, priority, confidentiality}: {
    title: string;
    description: string;
    type: string;
    category: string;
    department: string;
    compliance: string;
    priority: string;
    confidentiality: string;
  }) {
  const response = await Request.post('/policy-management/policies', {
    title,
    description,
    type,
    category,
    department,
    compliance,
    priority,
    confidentiality,
  });
    return response;
  }

  async updatePolicy(policyId: number, data: Record<string, any>) {
    const response = await Request.patch(`/policy-management/policies/${policyId}`, data);
    return response;
  }

  // ============= RELEASES =============
  async getPolicyReleases(policyId: number) {
    const response = await Request.get(`/policy-management/policies/${policyId}/releases`);
    return response;
  }

  async addPolicyRelease(policyId: number, formData: FormData) {
    const response = await Request.post(`/policy-management/policies/${policyId}/releases`, formData,
      {headers: { 'Content-Type': 'multipart/form-data' },});
    return response;
  }

  async getRelease(releaseId: string) {
    const response = await Request.get(`/policy-management/releases/${releaseId}`);
    return response.data.release;
  }

  async submitRelease(releaseId: string) {
    const response = await Request.post(`/policy-management/releases/${releaseId}/submit`);
    return response;
  }

  async approveRelease(releaseId: string) {
    const response = await Request.post(`/policy-management/releases/${releaseId}/approve`);
    return response;
  }

  async rejectRelease(releaseId: string) {
    const response = await Request.post(`/policy-management/releases/${releaseId}/reject`);
    return response;
  }

  async activateRelease(releaseId: string) {
    const response = await Request.post(`/policy-management/releases/${releaseId}/activate`);
    return response;
  }

  async compareReleases(outgoingReleaseId: string, incomingReleaseId: string) {
    const response = await Request.post(`/policy-management/releases/compare`, {
      outgoing_release_id: outgoingReleaseId,
      incoming_release_id: incomingReleaseId,
    });
    return response;
  }

  // ============= COMMENTS =============
  async getReleaseComments(releaseId: string) {
    const response = await Request.get(`/policy-management/releases/${releaseId}/comments`);
    return response;
  }

  async addReleaseComment( releaseId: string, { line, type, priority, content,}:
    { line: number; type: string; priority: string; content: string }) {
    const response = await Request.post(`/policy-management/releases/${releaseId}/comments`, {
      line,
      type,
      priority,
      content,
    });
    return response
  }

  // ============= AUTHORS =============
  async addPolicyAuthor(policyId: number, authorId: number) {
    const response = await Request.post(`/policy-management/policies/${policyId}/authors`, { author_id: authorId });
    return response;
  }

  async removePolicyAuthor(policyId: number, authorId: number) {
    const response = await Request.delete(`/policy-management/policies/${policyId}/authors/${authorId}`);
    return response;
  }

  // ============= REVIEWERS =============
  async addPolicyReviewer(policyId: number, reviewerId: number) {
    const response = await Request.post(`/policy-management/policies/${policyId}/reviewers`, { reviewer_id: reviewerId });
    return response;
  }

  async removePolicyReviewer(policyId: number, reviewerId: number) {
    const response = await Request.delete(`/policy-management/policies/${policyId}/reviewers/${reviewerId}`);
    return response;
  }

  // ============= VIEWERS =============

  async addPolicyViewer(policyId: number, viewerId: number) {
    const response = await Request.post(`/policy-management/policies/${policyId}/viewers`, { viewer_id: viewerId });
    return response;
  }

  async removePolicyViewer(policyId: number, viewerId: number) {
    const response = await Request.delete(`/policy-management/policies/${policyId}/viewers/${viewerId}`);
    return response;
  }

  // ============= ATTACHMENTS =============
  async addPolicyAttachment(policyId: number, formData: FormData) {
    const response = await Request.post(`/policy-management/policies/${policyId}/attachments`, formData,
      { headers: { 'Content-Type': 'multipart/form-data' } });
    return response;
  }

  async removeAttachment(attachmentId: string) {
    const response = await Request.delete(`/policy-management/attachments/${attachmentId}`);
    return response;
  }

  // ============= RELATIONS =============
  async addRelatedPolicy(policyId: number, relatedPolicyId: number) {
    const response = await Request.post(`/policy-management/policies/${policyId}/relations`, {
      related_policy_id: relatedPolicyId,
    });
    return response;
  }

  async removeRelatedPolicy(policyId: number, relatedPolicyId: number) {
    const response = await Request.delete(`/policy-management/policies/${policyId}/relations/${relatedPolicyId}`);
    return response;
  }
}
export default PolicyManagement;
