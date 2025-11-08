'use client';

import { PolicyManagementAPI, Release, Comment } from '@/lib/api/policy-management';
import { useEffect, useState } from 'react';

interface Activity {
  id: string;
  user: string;
  action: string;
  timeAgo: string;
  timestamp: Date;
  type: 'release' | 'comment' | 'approval' | 'rejection';
}

interface PolicyActivityProps {
  policyId: number;
}

export function PolicyActivity({ policyId }: PolicyActivityProps) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPolicyActivity = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Fetch all releases for the policy
        const releasesResponse = await PolicyManagementAPI.getPolicyReleases(policyId);

        if (!releasesResponse.success || !releasesResponse.data) {
          throw new Error('Failed to fetch policy activity');
        }

        const releases = releasesResponse.data;
        const allActivities: Activity[] = [];

        // Process releases and create activities
        for (const release of releases) {
          // Add release creation activity
          if (release.created_at) {
            allActivities.push({
              id: `release-created-${release.id}`,
              user: 'System',
              action: `Created release version ${release.version}`,
              timeAgo: getTimeAgo(release.created_at),
              timestamp: new Date(release.created_at),
              type: 'release',
            });
          }

          // Add submission activity
          if (release.submitted_at) {
            allActivities.push({
              id: `release-submitted-${release.id}`,
              user: 'Author',
              action: `Submitted version ${release.version} for review`,
              timeAgo: getTimeAgo(release.submitted_at),
              timestamp: new Date(release.submitted_at),
              type: 'release',
            });
          }

          // Add approval activity
          if (release.approved_at) {
            allActivities.push({
              id: `release-approved-${release.id}`,
              user: 'Reviewer',
              action: `Approved version ${release.version}`,
              timeAgo: getTimeAgo(release.approved_at),
              timestamp: new Date(release.approved_at),
              type: 'approval',
            });
          }

          // Add rejection activity
          if (release.rejected_at) {
            allActivities.push({
              id: `release-rejected-${release.id}`,
              user: 'Reviewer',
              action: `Rejected version ${release.version}`,
              timeAgo: getTimeAgo(release.rejected_at),
              timestamp: new Date(release.rejected_at),
              type: 'rejection',
            });
          }

          // Add activation activity
          if (release.activated_at) {
            allActivities.push({
              id: `release-activated-${release.id}`,
              user: 'Administrator',
              action: `Activated version ${release.version}`,
              timeAgo: getTimeAgo(release.activated_at),
              timestamp: new Date(release.activated_at),
              type: 'approval',
            });
          }

          // Fetch and process comments for this release
          try {
            const commentsResponse = await PolicyManagementAPI.getReleaseComments(release.id);
            if (commentsResponse.success && commentsResponse.data) {
              for (const comment of commentsResponse.data) {
                allActivities.push({
                  id: `comment-${comment.id}`,
                  user: comment.author.name,
                  action: `Added ${comment.type.toLowerCase()} on version ${release.version}: "${comment.content.substring(0, 50)}${comment.content.length > 50 ? '...' : ''}"`,
                  timeAgo: getTimeAgo(comment.created_at),
                  timestamp: new Date(comment.created_at),
                  type: 'comment',
                });
              }
            }
          } catch (error) {
            console.error('Error fetching comments for release:', error);
          }
        }

        // Sort activities by timestamp (most recent first)
        allActivities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

        // Limit to most recent 10 activities
        setActivities(allActivities.slice(0, 10));
      } catch (err) {
        console.error('Error fetching policy activity:', err);
        setError(err instanceof Error ? err.message : 'Failed to load activity');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPolicyActivity();
  }, [policyId]);

  const getTimeAgo = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minute${Math.floor(seconds / 60) !== 1 ? 's' : ''} ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hour${Math.floor(seconds / 3600) !== 1 ? 's' : ''} ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)} day${Math.floor(seconds / 86400) !== 1 ? 's' : ''} ago`;
    if (seconds < 2592000) return `${Math.floor(seconds / 604800)} week${Math.floor(seconds / 604800) !== 1 ? 's' : ''} ago`;
    if (seconds < 31536000) return `${Math.floor(seconds / 2592000)} month${Math.floor(seconds / 2592000) !== 1 ? 's' : ''} ago`;
    return `${Math.floor(seconds / 31536000)} year${Math.floor(seconds / 31536000) !== 1 ? 's' : ''} ago`;
  };

  const getIndicatorColor = (type: Activity['type']): string => {
    switch (type) {
      case 'approval':
        return 'bg-green-500';
      case 'rejection':
        return 'bg-red-500';
      case 'comment':
        return 'bg-yellow-500';
      case 'release':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h3 className="text-base font-semibold">Recent Activity</h3>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h3 className="text-base font-semibold">Recent Activity</h3>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="space-y-4">
        <h3 className="text-base font-semibold">Recent Activity</h3>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-600">No recent activity for this policy.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold">Recent Activity</h3>

      {/* Activity List */}
      <div className="space-y-3">
        {activities.map((activity) => (
          <div 
            key={activity.id} 
            className="border border-gray-200 rounded-lg p-3 bg-white hover:shadow-sm transition-shadow"
          >
            <div className="flex items-start gap-3">
              {/* Colored indicator based on activity type */}
              <div 
                className={`w-2 h-2 ${getIndicatorColor(activity.type)} rounded-full mt-1.5 flex-shrink-0`} 
              />

              {/* Activity content */}
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900">{activity.user}</h4>
                <p className="text-sm text-gray-600 mt-0.5">{activity.action}</p>
                <p className="text-xs text-gray-400 mt-1">{activity.timeAgo}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Activity Legend */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 mb-2">Activity Types:</p>
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-xs text-gray-600">Approved</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <span className="text-xs text-gray-600">Rejected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <span className="text-xs text-gray-600">Comment</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-xs text-gray-600">Release</span>
          </div>
        </div>
      </div>
    </div>
  );
}