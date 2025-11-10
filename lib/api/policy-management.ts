import { Request } from './request';

export class PolicyManagementAPI {

  // ============= POLICIES =============

  async getPolicies() {

    try {

      const response = await Request.get('/policy-management/policies');

      return response;

    } catch (error) {

      console.error('Error fetching policies:', error);

      throw error;

    }

  }

  async getPolicy(policyId: number) {

    try {

      const response = await Request.get(`/policy-management/policies/${policyId}`);

      return response;

    } catch (error) {

      console.error(`Error fetching policy ${policyId}:`, error);

      throw error;

    }

  }

  async createPolicy({

    title,

    description,

    type,

    category,

    department,

    compliance,

    priority,

    confidentiality,

  }: {

    title: string;

    description: string;

    type: string;

    category: string;

    department: string;

    compliance: string;

    priority: string;

    confidentiality: string;

  }) {

    try {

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

    } catch (error) {

      console.error('Error creating policy:', error);

      throw error;

    }

  }

  async updatePolicy(policyId: number, data: Record<string, any>) {

    try {

      const response = await Request.patch(`/policy-management/policies/${policyId}`, data);

      return response;

    } catch (error) {

      console.error(`Error updating policy ${policyId}:`, error);

      throw error;

    }

  }

  // ============= RELEASES =============

  async getPolicyReleases(policyId: number) {

    try {

      const response = await Request.get(`/policy-management/policies/${policyId}/releases`);

      return response;

    } catch (error) {

      console.error(`Error fetching releases for policy ${policyId}:`, error);

      throw error;

    }

  }

  async addPolicyRelease(policyId: number, formData: FormData) {

    try {

      const response = await Request.post(

        `/policy-management/policies/${policyId}/releases`,

        formData,

        {

          headers: { 'Content-Type': 'multipart/form-data' },

        }

      );

      return response;

    } catch (error) {

      console.error(`Error adding release to policy ${policyId}:`, error);

      throw error;

    }

  }

  async getRelease(releaseId: string) {

    try {

      const response = await Request.get(`/policy-management/releases/${releaseId}`);

      return response;

    } catch (error) {

      console.error(`Error fetching release ${releaseId}:`, error);

      throw error;

    }

  }

  async submitRelease(releaseId: string) {

    try {

      const response = await Request.post(`/policy-management/releases/${releaseId}/submit`);

      return response;

    } catch (error) {

      console.error(`Error submitting release ${releaseId}:`, error);

      throw error;

    }

  }

  async approveRelease(releaseId: string) {

    try {

      const response = await Request.post(`/policy-management/releases/${releaseId}/approve`);

      return response;

    } catch (error) {

      console.error(`Error approving release ${releaseId}:`, error);

      throw error;

    }

  }

  async rejectRelease(releaseId: string) {

    try {

      const response = await Request.post(`/policy-management/releases/${releaseId}/reject`);

      return response;

    } catch (error) {

      console.error(`Error rejecting release ${releaseId}:`, error);

      throw error;

    }

  }

  async activateRelease(releaseId: string) {

    try {

      const response = await Request.post(`/policy-management/releases/${releaseId}/activate`);

      return response;

    } catch (error) {

      console.error(`Error activating release ${releaseId}:`, error);

      throw error;

    }

  }

  async compareReleases(outgoingReleaseId: string, incomingReleaseId: string) {

    try {

      const response = await Request.post(`/policy-management/releases/compare`, {

        outgoing_release_id: outgoingReleaseId,

        incoming_release_id: incomingReleaseId,

      });

      return response;

    } catch (error) {

      console.error('Error comparing releases:', error);

      throw error;

    }

  }

  // ============= COMMENTS =============

  async getReleaseComments(releaseId: string) {

    try {

      const response = await Request.get(`/policy-management/releases/${releaseId}/comments`);

      return response;

    } catch (error) {

      console.error(`Error fetching comments for release ${releaseId}:`, error);

      throw error;

    }

  }

  async addReleaseComment(

    releaseId: string,

    {

      line,

      type,

      priority,

      content,

    }: { line: number; type: string; priority: string; content: string }

  ) {

    try {

      const response = await Request.post(`/policy-management/releases/${releaseId}/comments`, {

        line,

        type,

        priority,

        content,

      });

      return response;

    } catch (error) {

      console.error(`Error adding comment to release ${releaseId}:`, error);

      throw error;

    }

  }

  // ============= AUTHORS =============

  async addPolicyAuthor(policyId: number, authorId: number) {

    try {

      const response = await Request.post(`/policy-management/policies/${policyId}/authors`, {

        author_id: authorId,

      });

      return response;

    } catch (error) {

      console.error(`Error adding author to policy ${policyId}:`, error);

      throw error;

    }

  }

  async removePolicyAuthor(policyId: number, authorId: number) {

    try {

      const response = await Request.delete(

        `/policy-management/policies/${policyId}/authors/${authorId}`

      );

      return response;

    } catch (error) {

      console.error(`Error removing author from policy ${policyId}:`, error);

      throw error;

    }

  }

  // ============= REVIEWERS =============

  async addPolicyReviewer(policyId: number, reviewerId: number) {

    try {

      const response = await Request.post(`/policy-management/policies/${policyId}/reviewers`, {

        reviewer_id: reviewerId,

      });

      return response;

    } catch (error) {

      console.error(`Error adding reviewer to policy ${policyId}:`, error);

      throw error;

    }

  }

  async removePolicyReviewer(policyId: number, reviewerId: number) {

    try {

      const response = await Request.delete(

        `/policy-management/policies/${policyId}/reviewers/${reviewerId}`

      );

      return response;

    } catch (error) {

      console.error(`Error removing reviewer from policy ${policyId}:`, error);

      throw error;

    }

  }

  // ============= VIEWERS =============

  async addPolicyViewer(policyId: number, viewerId: number) {

    try {

      const response = await Request.post(`/policy-management/policies/${policyId}/viewers`, {

        viewer_id: viewerId,

      });

      return response;

    } catch (error) {

      console.error(`Error adding viewer to policy ${policyId}:`, error);

      throw error;

    }

  }

  async removePolicyViewer(policyId: number, viewerId: number) {

    try {

      const response = await Request.delete(

        `/policy-management/policies/${policyId}/viewers/${viewerId}`

      );

      return response;

    } catch (error) {

      console.error(`Error removing viewer from policy ${policyId}:`, error);

      throw error;

    }

  }

  // ============= ATTACHMENTS =============

  async addPolicyAttachment(policyId: number, formData: FormData) {

    try {

      const response = await Request.post(

        `/policy-management/policies/${policyId}/attachments`,

        formData,

        {

          headers: { 'Content-Type': 'multipart/form-data' },

        }

      );

      return response;

    } catch (error) {

      console.error(`Error adding attachment to policy ${policyId}:`, error);

      throw error;

    }

  }

  async removeAttachment(attachmentId: string) {

    try {

      const response = await Request.delete(`/policy-management/attachments/${attachmentId}`);

      return response;

    } catch (error) {

      console.error(`Error removing attachment ${attachmentId}:`, error);

      throw error;

    }

  }

  // ============= RELATIONS =============

  async addRelatedPolicy(policyId: number, relatedPolicyId: number) {

    try {

      const response = await Request.post(`/policy-management/policies/${policyId}/relations`, {

        related_policy_id: relatedPolicyId,

      });

      return response;

    } catch (error) {

      console.error(`Error adding related policy to policy ${policyId}:`, error);

      throw error;

    }

  }

  async removeRelatedPolicy(policyId: number, relatedPolicyId: number) {

    try {

      const response = await Request.delete(

        `/policy-management/policies/${policyId}/relations/${relatedPolicyId}`

      );

      return response;

    } catch (error) {

      console.error(`Error removing related policy from policy ${policyId}:`, error);

      throw error;

    }

  }

}

export default PolicyManagementAPI;
 