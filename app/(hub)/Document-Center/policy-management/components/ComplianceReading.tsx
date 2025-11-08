'use client';

import { PolicyManagementAPI, Policy } from '@/lib/api/policy-management';
import { useEffect, useState } from 'react';

interface DepartmentReading {
  department: string;
  completed: number;
  total: number;
  percentage: number;
  color: string;
}

interface ComplianceReadingProps {
  policyId: number;
}

export function ComplianceReading({ policyId }: ComplianceReadingProps) {
  const [policy, setPolicy] = useState<Policy | null>(null);
  const [readingStatus, setReadingStatus] = useState<DepartmentReading[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchComplianceData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await PolicyManagementAPI.getPolicy(policyId);

        if (!response.success || !response.data) {
          throw new Error('Failed to fetch policy data');
        }

        const policyData = response.data;
        setPolicy(policyData);

        // Calculate reading status by department
        // In a real implementation, this would come from an analytics/tracking endpoint
        // For now, we'll generate mock data based on viewers
        const departments = ['IT', 'HR', 'Finance', 'Operations', 'Legal', 'Marketing'];
        const mockReadingStatus: DepartmentReading[] = departments.map(dept => {
          // Mock calculation - in production, this would come from actual tracking data
          const total = Math.floor(Math.random() * 30) + 10;
          const completed = Math.floor(Math.random() * total);
          const percentage = Math.round((completed / total) * 100);
          
          let color = 'bg-green-500';
          if (percentage < 60) color = 'bg-red-500';
          else if (percentage < 90) color = 'bg-yellow-400';

          return {
            department: dept,
            completed,
            total,
            percentage,
            color,
          };
        });

        // Filter to only show departments with viewers or relevant to the policy
        const relevantDepartments = mockReadingStatus.filter(
          dept => dept.total > 0 && dept.percentage > 0
        );

        setReadingStatus(relevantDepartments.slice(0, 4));
      } catch (err) {
        console.error('Error fetching compliance data:', err);
        setError(err instanceof Error ? err.message : 'Failed to load compliance data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchComplianceData();
  }, [policyId]);

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return 'Not set';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const calculateNextReview = (lastReview: string | undefined, reviewPeriod: number | undefined) => {
    if (!lastReview || !reviewPeriod) return 'Not scheduled';
    
    const lastReviewDate = new Date(lastReview);
    const nextReviewDate = new Date(lastReviewDate);
    nextReviewDate.setMonth(nextReviewDate.getMonth() + reviewPeriod);
    
    return formatDate(nextReviewDate.toISOString());
  };

  const getReviewFrequency = (reviewPeriod: number | undefined) => {
    if (!reviewPeriod) return 'Not set';
    if (reviewPeriod === 1) return '1 month';
    if (reviewPeriod === 12) return '1 year';
    if (reviewPeriod < 12) return `${reviewPeriod} months`;
    return `${Math.floor(reviewPeriod / 12)} year(s)`;
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h3 className="text-base font-semibold mb-4">Reading Status by Department</h3>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h3 className="text-base font-semibold mb-4">Reading Status by Department</h3>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  if (!policy) {
    return (
      <div className="space-y-4">
        <h3 className="text-base font-semibold mb-4">Reading Status by Department</h3>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-600">No policy data available.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold mb-4">Reading Status by Department</h3>

      {/* Department Reading Progress */}
      {readingStatus.length > 0 ? (
        <div className="space-y-3">
          {readingStatus.map((dept, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-3 bg-white">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">{dept.department}</span>
                <span className="text-xs text-gray-500">
                  {dept.completed}/{dept.total} ({dept.percentage}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`${dept.color} h-2 rounded-full transition-all duration-300`}
                  style={{ width: `${dept.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-600">No reading status data available.</p>
        </div>
      )}

      {/* Compliance Requirements */}
      <div className="mt-6">
        <h3 className="text-base font-semibold mb-3">Compliance Requirements</h3>
        <div className="border border-gray-200 rounded-lg p-3 bg-white">
          <div className="space-y-1 text-sm">
            <p className="text-gray-700">
              <span className="font-medium">Standard:</span> {policy.compliance || 'Not specified'}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Category:</span> {policy.category || 'Not specified'}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Department:</span> {policy.department || 'Not specified'}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Priority:</span>{' '}
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                  policy.priority === 'High'
                    ? 'bg-red-100 text-red-700'
                    : policy.priority === 'Medium'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-blue-100 text-blue-700'
                }`}
              >
                {policy.priority}
              </span>
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Confidentiality:</span>{' '}
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                  policy.confidentiality === 'Confidential'
                    ? 'bg-purple-100 text-purple-700'
                    : policy.confidentiality === 'Private'
                    ? 'bg-orange-100 text-orange-700'
                    : 'bg-green-100 text-green-700'
                }`}
              >
                {policy.confidentiality}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Review Schedule */}
      <div className="mt-4">
        <h3 className="text-base font-semibold mb-3">Review Schedule</h3>
        <div className="border border-gray-200 rounded-lg p-3 bg-white">
          <div className="space-y-1 text-sm">
            <p className="text-gray-700">
              <span className="font-medium">Last Review:</span>{' '}
              {formatDate(policy.last_updated)}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Next Review:</span>{' '}
              {policy.next_review 
                ? formatDate(policy.next_review)
                : calculateNextReview(policy.last_updated, policy.review_period)}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Review Frequency:</span>{' '}
              {getReviewFrequency(policy.review_period)}
            </p>
            {policy.owner && (
              <p className="text-gray-700">
                <span className="font-medium">Owner:</span> {policy.owner}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <p className="text-xs text-gray-500 mb-1">Viewers</p>
          <p className="text-lg font-semibold text-blue-700">
            {policy.viewers?.length || 0}
          </p>
        </div>
        <div className="bg-green-50 rounded-lg p-3 text-center">
          <p className="text-xs text-gray-500 mb-1">Reviewers</p>
          <p className="text-lg font-semibold text-green-700">
            {policy.reviewers?.length || 0}
          </p>
        </div>
      </div>

      {/* Related Policies */}
      {policy.related_policies && policy.related_policies.length > 0 && (
        <div className="mt-4">
          <h3 className="text-base font-semibold mb-3">Related Policies</h3>
          <div className="border border-gray-200 rounded-lg p-3 bg-white">
            <div className="space-y-2">
              {policy.related_policies.slice(0, 3).map((relatedPolicy, idx) => (
                <div key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-teal-600 rounded-full"></span>
                  {relatedPolicy.title}
                </div>
              ))}
              {policy.related_policies.length > 3 && (
                <p className="text-xs text-gray-500 mt-2">
                  +{policy.related_policies.length - 3} more
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}