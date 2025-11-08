'use client';

import { Badge } from '@/components/ui/badge';
import { PolicyManagementAPI, Release } from '@/lib/api/policy-management';
import { useEffect, useState } from 'react';

interface ApprovalHistoryProps {
  policyId: number;
}

export function ApprovalHistory({ policyId }: ApprovalHistoryProps) {
  const [releases, setReleases] = useState<Release[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchApprovalHistory = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await PolicyManagementAPI.getPolicyReleases(policyId);

        if (!response.success || !response.data) {
          throw new Error('Failed to fetch approval history');
        }

        // Sort releases by date (newest first)
        const sortedReleases = response.data.sort((a, b) => {
          const dateA = new Date(b.updated_at || b.created_at);
          const dateB = new Date(a.updated_at || a.created_at);
          return dateA.getTime() - dateB.getTime();
        });

        setReleases(sortedReleases);
      } catch (err) {
        console.error('Error fetching approval history:', err);
        setError(err instanceof Error ? err.message : 'Failed to load approval history');
      } finally {
        setIsLoading(false);
      }
    };

    fetchApprovalHistory();
  }, [policyId]);

  const getStatusBadgeClass = (status: Release['status']) => {
    switch (status) {
      case 'Active':
      case 'Approved':
        return 'bg-green-100 text-green-700 hover:bg-green-100';
      case 'Under Review':
        return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100';
      case 'Draft':
        return 'bg-gray-100 text-gray-600 hover:bg-gray-100';
      case 'Rejected':
        return 'bg-red-100 text-red-700 hover:bg-red-100';
      default:
        return 'bg-gray-100 text-gray-600 hover:bg-gray-100';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getApproverText = (release: Release) => {
    if (release.status === 'Approved' || release.status === 'Active') {
      return 'Approved by Chief Privacy Officer';
    } else if (release.status === 'Under Review') {
      return 'Pending approval';
    } else if (release.status === 'Rejected') {
      return 'Rejected by reviewer';
    } else {
      return 'Draft - not submitted';
    }
  };

  const getDisplayDate = (release: Release) => {
    if (release.approved_at) return formatDate(release.approved_at);
    if (release.activated_at) return formatDate(release.activated_at);
    if (release.rejected_at) return formatDate(release.rejected_at);
    if (release.submitted_at) return formatDate(release.submitted_at);
    return formatDate(release.updated_at || release.created_at);
  };

  const activeRelease = releases.find(r => r.status === 'Active');
  const approvedReleases = releases.filter(
    r => r.status === 'Approved' || r.status === 'Active'
  );

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h3 className="text-base font-semibold">Approval History</h3>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h3 className="text-base font-semibold">Approval History</h3>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  if (releases.length === 0) {
    return (
      <div className="space-y-4">
        <h3 className="text-base font-semibold">Approval History</h3>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-600">No approval history available for this policy.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold">Approval History</h3>

      {/* Version History */}
      <div className="space-y-3">
        {releases.map((release, index) => (
          <div
            key={release.id}
            className="border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow bg-white"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-sm">
                    Version {release.version}
                  </span>
                  <Badge className={getStatusBadgeClass(release.status)}>
                    {release.status}
                  </Badge>
                </div>
                <p className="text-xs text-gray-500">{getApproverText(release)}</p>
                {release.comments && release.comments.length > 0 && (
                  <p className="text-xs text-gray-400 mt-1">
                    {release.comments.length} comment{release.comments.length !== 1 ? 's' : ''}
                  </p>
                )}
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">{getDisplayDate(release)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Current Approver */}
      {activeRelease && (
        <div className="mt-6">
          <h3 className="text-base font-semibold mb-3">Current Approver</h3>
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              Chief Privacy Officer has approval authority for this policy.
              {activeRelease.activated_at && (
                <> Last activated on {formatDate(activeRelease.activated_at)}.</>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Stats Summary */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <p className="text-xs text-gray-500 mb-1">Total Versions</p>
          <p className="text-lg font-semibold text-gray-900">{releases.length}</p>
        </div>
        <div className="bg-green-50 rounded-lg p-3 text-center">
          <p className="text-xs text-gray-500 mb-1">Approved</p>
          <p className="text-lg font-semibold text-green-700">
            {approvedReleases.length}
          </p>
        </div>
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <p className="text-xs text-gray-500 mb-1">Active Version</p>
          <p className="text-lg font-semibold text-blue-700">
            {activeRelease ? activeRelease.version : 'None'}
          </p>
        </div>
      </div>
    </div>
  );
}