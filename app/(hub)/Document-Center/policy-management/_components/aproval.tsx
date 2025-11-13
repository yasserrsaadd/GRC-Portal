import { useState, useEffect } from 'react';
import Requests from '@/lib/api';
import { Spinner } from '@/components/ui/spinner';
import { ReleaseStatus, Release, ApprovalProps } from '@/lib/types';

export default function Approval({ policyDetails }: ApprovalProps) {
  const [releases, setReleases] = useState<Release[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReleases = async () => {
      if (!policyDetails?.id) {
        setError('No policy selected');
        return;
      }

      const policyId = policyDetails.id;

      try {
        setLoading(true);
        setError(null);
        const response = await Requests.PolicyManagement.getPolicyReleases(policyId);
        setReleases(response.data.releases || []);
      } catch (error) {
        console.error('Error fetching releases:', error);
        setError('Failed to fetch release history');
      } finally {
        setLoading(false);
      }
    };

    if (policyDetails?.id) {
      fetchReleases();
    } else {
      setReleases([]);
      setError(null);
    }
  }, [policyDetails?.id]);

  // Format date helper
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Status color helper
  const getStatusColor = (status?: ReleaseStatus): string => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'bg-success-muted/20 text-success-active';
      case 'archived':
        return 'bg-muted text-muted-foreground';
      case 'draft':
        return 'bg-warning-muted text-warning';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (!policyDetails) {
    return (
      <div className="p-4 bg-background rounded-xl shadow">
        <div className="text-center py-8">
          <p className="text-muted-foreground">No policy selected</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-background rounded-xl shadow">
        <div className="text-center py-8">
          <p className="text-danger-active">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 bg-background rounded-xl shadow">
      {/* Header */}
      <h2 className="text-xl font-bold mb-6 text-text">Release History</h2>

      {/* Release List */}
      <div className="space-y-4">
        {releases.length > 0 ? (
          releases.map((release) => (
            <div
              key={release.id}
              className="border border-border-main rounded-lg py-2 px-4"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <span className="font-bold text-text">{release.version}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                      release.status
                    )}`}
                  >
                    {release.status}
                  </span>
                </div>
                <span className="text-muted-foreground font-medium">
                  {formatDate(release.created_at)}
                </span>
              </div>
              <div className="mt-1 flex items-center space-x-4 text-sm text-muted-foreground">
                <span>Size: {(release.size / 1024).toFixed(1)} KB</span>
                <span>•</span>
                <span>Reading time: {Math.ceil(release.reading_time / 60)} min</span>
                <span>•</span>
                <span>Last updated: {formatDate(release.updated_at)}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p className="text-lg font-medium">No releases found</p>
            <p className="text-sm">This policy doesn&apos;t have any releases yet.</p>
          </div>
        )}
      </div>

      <div className="mt-4">
        <h2 className="text-lg text-text font-bold mb-4">
          Current Approver
        </h2>
        <p className="text-sm text-text font-medium p-8 bg-active-tabs rounded-md">
          Chief Privacy Officer has approval authority for this policy. Next review
          scheduled for 2025-12-15.
        </p>
      </div>
    </div>
  );
}
