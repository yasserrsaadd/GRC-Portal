import Request from './request';
import type { ApiResponse } from './request';

// API endpoint: https://apigetaway-staging.sustaingrc.com/policy-management
const POLICY_API_BASE = '/policy-management';

// Types for Policy Management
export interface Policy {
  id: number;
  title: string;
  description: string;
  type: string;
  category: string;
  department: string;
  compliance: string;
  priority: 'High' | 'Medium' | 'Low';
  confidentiality: 'Public' | 'Private' | 'Confidential';
  review_period?: number;
  status?: string;
  owner?: string;
  next_review?: string;
  last_updated?: string;
  version?: string;
  authors?: User[];
  reviewers?: User[];
  viewers?: User[];
  attachments?: Attachment[];
  related_policies?: Policy[];
  active_release?: Release;
}

export interface Release {
  id: string;
  policy_id: number;
  version: string;
  document_url?: string;
  content?: string;
  status: 'Draft' | 'Under Review' | 'Approved' | 'Active' | 'Rejected';
  created_at: string;
  updated_at: string;
  submitted_at?: string;
  approved_at?: string;
  activated_at?: string;
  rejected_at?: string;
  comments?: Comment[];
}

export interface Comment {
  id: string;
  release_id: string;
  line: number;
  type: 'Issue' | 'Suggestion' | 'Question';
  priority: 'High' | 'Medium' | 'Low';
  content: string;
  author: User;
  created_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role?: string;
  department?: string;
}

export interface Attachment {
  id: string;
  name: string;
  document_url: string;
  size: number;
  uploaded_at: string;
}

export interface CompareResult {
  outgoing_release: Release;
  incoming_release: Release;
  differences: {
    added: string[];
    removed: string[];
    modified: string[];
  };
}

// Policy Management API Service
export class PolicyManagementAPI {
  // ============= POLICIES =============
  
  /**
   * Get all policies
   * GET /policies
   */
  static async getPolicies(): Promise<ApiResponse<Policy[]>> {
    return Request.get<Policy[]>(`${POLICY_API_BASE}/policies`);
  }

  /**
   * Get a specific policy by ID
   * GET /policies/:id
   */
  static async getPolicy(policyId: number): Promise<ApiResponse<Policy>> {
    return Request.get<Policy>(`${POLICY_API_BASE}/policies/${policyId}`);
  }

  /**
   * Create a new policy
   * POST /policies
   */
   async createPolicy(data: {
    title: string;
    description: string;
    type: string;
    category: string;
    department: string;
    compliance: string;
    priority: 'High' | 'Medium' | 'Low';
    confidentiality: 'Public' | 'Private' | 'Confidential';
  }): Promise<ApiResponse<Policy>> {
    return Request.post<Policy>(`${POLICY_API_BASE}/policies`, data);
  }

  /**
   * Update a policy
   * PATCH /policies/:id
   */
  static async updatePolicy(
    policyId: number,
    data: Partial<Policy>
  ): Promise<ApiResponse<Policy>> {
    return Request.patch<Policy>(`${POLICY_API_BASE}/policies/${policyId}`, data);
  }

  // ============= RELEASES =============

  /**
   * Get all releases for a policy
   * GET /policies/:id/releases
   */
  static async getPolicyReleases(policyId: number): Promise<ApiResponse<Release[]>> {
    return Request.get<Release[]>(`${POLICY_API_BASE}/policies/${policyId}/releases`);
  }

  /**
   * Add a new release to a policy
   * POST /policies/:id/releases (FormData with document file)
   */
  static async addPolicyRelease(
    policyId: number,
    data: FormData
  ): Promise<ApiResponse<Release>> {
    return Request.post<Release>(
      `${POLICY_API_BASE}/policies/${policyId}/releases`,
      data,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
  }

  /**
   * Get a specific release
   * GET /releases/:id
   */
  static async getRelease(releaseId: string): Promise<ApiResponse<Release>> {
    return Request.get<Release>(`${POLICY_API_BASE}/releases/${releaseId}`);
  }

  /**
   * Submit a release for review
   * POST /releases/:id/submit
   */
  static async submitRelease(releaseId: string): Promise<ApiResponse<Release>> {
    return Request.post<Release>(`${POLICY_API_BASE}/releases/${releaseId}/submit`);
  }

  /**
   * Approve a release
   * POST /releases/:id/approve
   */
  static async approveRelease(releaseId: string): Promise<ApiResponse<Release>> {
    return Request.post<Release>(`${POLICY_API_BASE}/releases/${releaseId}/approve`);
  }

  /**
   * Reject a release
   * POST /releases/:id/reject
   */
  static async rejectRelease(releaseId: string): Promise<ApiResponse<Release>> {
    return Request.post<Release>(`${POLICY_API_BASE}/releases/${releaseId}/reject`);
  }

  /**
   * Activate a release
   * POST /releases/:id/activate
   */
  static async activateRelease(releaseId: string): Promise<ApiResponse<Release>> {
    return Request.post<Release>(`${POLICY_API_BASE}/releases/${releaseId}/activate`);
  }

  /**
   * Compare two releases
   * POST /releases/compare
   */
  static async compareReleases(
    outgoingReleaseId: string,
    incomingReleaseId: string
  ): Promise<ApiResponse<CompareResult>> {
    return Request.post<CompareResult>(`${POLICY_API_BASE}/releases/compare`, {
      outgoing_release_id: outgoingReleaseId,
      incoming_release_id: incomingReleaseId,
    });
  }

  // ============= COMMENTS =============

  /**
   * Get comments for a release
   * GET /releases/:id/comments
   */
  static async getReleaseComments(releaseId: string): Promise<ApiResponse<Comment[]>> {
    return Request.get<Comment[]>(`${POLICY_API_BASE}/releases/${releaseId}/comments`);
  }

  /**
   * Add a comment to a release
   * POST /releases/:id/comments
   */
  static async addReleaseComment(
    releaseId: string,
    data: {
      line: number;
      type: 'Issue' | 'Suggestion' | 'Question';
      priority: 'High' | 'Medium' | 'Low';
      content: string;
    }
  ): Promise<ApiResponse<Comment>> {
    return Request.post<Comment>(
      `${POLICY_API_BASE}/releases/${releaseId}/comments`,
      data
    );
  }

  // ============= AUTHORS =============

  /**
   * Add an author to a policy
   * POST /policies/:id/authors
   */
  static async addPolicyAuthor(
    policyId: number,
    authorId: number
  ): Promise<ApiResponse<void>> {
    return Request.post(`${POLICY_API_BASE}/policies/${policyId}/authors`, {
      author_id: authorId,
    });
  }

  /**
   * Remove an author from a policy
   * DELETE /policies/:id/authors/:authorId
   */
  static async removePolicyAuthor(
    policyId: number,
    authorId: number
  ): Promise<ApiResponse<void>> {
    return Request.delete(
      `${POLICY_API_BASE}/policies/${policyId}/authors/${authorId}`
    );
  }

  // ============= REVIEWERS =============

  /**
   * Add a reviewer to a policy
   * POST /policies/:id/reviewers
   */
  static async addPolicyReviewer(
    policyId: number,
    reviewerId: number
  ): Promise<ApiResponse<void>> {
    return Request.post(`${POLICY_API_BASE}/policies/${policyId}/reviewers`, {
      reviewer_id: reviewerId,
    });
  }

  /**
   * Remove a reviewer from a policy
   * DELETE /policies/:id/reviewers/:reviewerId
   */
  static async removePolicyReviewer(
    policyId: number,
    reviewerId: number
  ): Promise<ApiResponse<void>> {
    return Request.delete(
      `${POLICY_API_BASE}/policies/${policyId}/reviewers/${reviewerId}`
    );
  }

  // ============= VIEWERS =============

  /**
   * Add a viewer to a policy
   * POST /policies/:id/viewers
   */
  static async addPolicyViewer(
    policyId: number,
    viewerId: number
  ): Promise<ApiResponse<void>> {
    return Request.post(`${POLICY_API_BASE}/policies/${policyId}/viewers`, {
      viewer_id: viewerId,
    });
  }

  /**
   * Remove a viewer from a policy
   * DELETE /policies/:id/viewers/:viewerId
   */
  static async removePolicyViewer(
    policyId: number,
    viewerId: number
  ): Promise<ApiResponse<void>> {
    return Request.delete(
      `${POLICY_API_BASE}/policies/${policyId}/viewers/${viewerId}`
    );
  }

  // ============= ATTACHMENTS =============

  /**
   * Add an attachment to a policy
   * POST /policies/:id/attachments (FormData with document file)
   */
  static async addPolicyAttachment(
    policyId: number,
    data: FormData
  ): Promise<ApiResponse<Attachment>> {
    return Request.post<Attachment>(
      `${POLICY_API_BASE}/policies/${policyId}/attachments`,
      data,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
  }

  /**
   * Remove an attachment
   * DELETE /attachments/:id
   */
  static async removeAttachment(attachmentId: string): Promise<ApiResponse<void>> {
    return Request.delete(`${POLICY_API_BASE}/attachments/${attachmentId}`);
  }

  // ============= RELATIONS =============

  /**
   * Add a related policy
   * POST /policies/:id/relations
   */
  static async addRelatedPolicy(
    policyId: number,
    relatedPolicyId: number
  ): Promise<ApiResponse<void>> {
    return Request.post(`${POLICY_API_BASE}/policies/${policyId}/relations`, {
      related_policy_id: relatedPolicyId,
    });
  }

  /**
   * Remove a related policy
   * DELETE /policies/:id/relations/:relatedId
   */
  static async removeRelatedPolicy(
    policyId: number,
    relatedPolicyId: number
  ): Promise<ApiResponse<void>> {
    return Request.delete(
      `${POLICY_API_BASE}/policies/${policyId}/relations/${relatedPolicyId}`
    );
  }
}

export default PolicyManagementAPI;
