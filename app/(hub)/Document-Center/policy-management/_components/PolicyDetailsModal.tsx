'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { X, FileText, Clock, Calendar, Shield } from 'lucide-react';
import { PolicyManagementAPI, Policy as ApiPolicy } from '@/lib/api/policy-management';

// Interfaces for child components
interface PolicyContentSectionsProps {
  policyTitle: string;
  policyId: number;
}

interface ApprovalHistoryProps {
  policyId: number;
}

interface ComplianceReadingProps {
  policyId: number;
}

interface PolicyAttachmentsProps {
  policyId: number;
}

interface PolicyActivityProps {
  policyId: number;
}

interface PolicyReviewsProps {
  policyId?: number; // Optional, in case PolicyReviews doesn't need it
}

// Mock child components (replace with actual imports)
const PolicyContentSections = ({ policyTitle, policyId }: PolicyContentSectionsProps) => (
  <div>{policyTitle} - Content for Policy ID: {policyId}</div>
);

const ApprovalHistory = ({ policyId }: ApprovalHistoryProps) => (
  <div>Approval History for Policy ID: {policyId}</div>
);

const ComplianceReading = ({ policyId }: ComplianceReadingProps) => (
  <div>Compliance Reading for Policy ID: {policyId}</div>
);

const PolicyAttachments = ({ policyId }: PolicyAttachmentsProps) => (
  <div>Attachments for Policy ID: {policyId}</div>
);

const PolicyActivity = ({ policyId }: PolicyActivityProps) => (
  <div>Activity for Policy ID: {policyId}</div>
);

const PolicyReviews = ({ policyId }: PolicyReviewsProps) => (
  <div>Reviews {policyId ? `for Policy ID: ${policyId}` : 'for all policies'}</div>
);

// Interface for the Policy expected by the component
interface Policy {
  id: number;
  document: string;
  version: string;
  duration: string;
  size: string;
  category: string;
  categorySubtitle: string;
  status: 'Active' | 'Under Review' | 'Needs Review';
  owner: string;
  updatedBy: string;
  nextReview: string;
  lastUpdated: string;
}

interface PolicyDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  policyId: number | null;
}

export function PolicyDetailsModal({ open, onOpenChange, policyId }: PolicyDetailsModalProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [policy, setPolicy] = useState<Policy | null>(null);
  const [relatedPolicies, setRelatedPolicies] = useState<ApiPolicy[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Simple date formatting function
  const formatDate = (date: string | undefined): string => {
    if (!date) return 'Unknown';
    try {
      return new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return 'Unknown';
    }
  };

  // Fetch policy details when the modal opens and policyId is provided
  useEffect(() => {
    if (open && policyId) {
      const fetchPolicy = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await PolicyManagementAPI.getPolicy(policyId);
          if (response.data) {
            const apiPolicy: ApiPolicy = response.data;
            const transformedPolicy: Policy = {
              id: apiPolicy.id,
              document: apiPolicy.title,
              version: apiPolicy.version || 'v1.0',
              duration: '5 min', // Placeholder: Could be calculated from release content
              size: 'Unknown', // Placeholder: Could be derived from release document
              category: apiPolicy.category,
              categorySubtitle: apiPolicy.type,
              status: (apiPolicy.status || 'Needs Review') as 'Active' | 'Under Review' | 'Needs Review',
              owner: apiPolicy.owner || 'Unknown',
              updatedBy: apiPolicy.owner || 'Unknown',
              nextReview: formatDate(apiPolicy.next_review),
              lastUpdated: formatDate(apiPolicy.last_updated),
            };
            setPolicy(transformedPolicy);
            setRelatedPolicies(apiPolicy.related_policies || []);
          } else {
            setError('No policy data found');
          }
        } catch (err) {
          setError('Failed to fetch policy details');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchPolicy();
    } else {
      setPolicy(null);
      setRelatedPolicies([]);
    }
  }, [open, policyId]);

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-teal-600 hover:bg-teal-700 text-white';
      case 'Under Review':
        return 'bg-yellow-500 hover:bg-yellow-600 text-white';
      case 'Needs Review':
        return 'bg-red-500 hover:bg-red-600 text-white';
      default:
        return 'bg-gray-500 hover:bg-gray-600 text-white';
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'content', label: 'Content & Sections', icon: FileText },
    { id: 'approval', label: 'Approval History', icon: Shield },
    { id: 'compliance', label: 'Compliance & Reading', icon: Shield },
    { id: 'attachments', label: 'Attachments', icon: FileText },
    { id: 'activity', label: 'Activity', icon: Clock },
    { id: 'reviews', label: 'Reviews', icon: FileText },
  ];

  if (!open || !policyId) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 max-w-3xl w-full max-h-[90vh]">
        <div
          className="bg-white rounded-lg shadow-xl w-full h-full flex flex-col min-h-0"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-6 pt-5 pb-3">
            <DialogHeader>
              <DialogTitle>{policy?.document || 'Policy Details'}</DialogTitle>
            </DialogHeader>
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                {loading ? (
                  <p className="text-lg font-bold">Loading...</p>
                ) : error ? (
                  <p className="text-lg font-bold text-red-600">{error}</p>
                ) : policy ? (
                  <>
                    <h2 className="text-lg font-bold mb-1">{policy.document}</h2>
                    <p className="text-xs text-gray-600">
                      Category: {policy.category} • {policy.version}
                    </p>
                  </>
                ) : null}
              </div>
              {policy && (
                <div className="flex items-center gap-2">
                  <Badge className={getStatusBadgeClass(policy.status)}>
                    {policy.status}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onOpenChange(false)}
                    className="h-7 w-7 rounded-full hover:bg-gray-100"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            <div className="border-b">
              <div className="flex flex-wrap gap-x-2 gap-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1 py-2 px-0.5 border-b-2 transition-colors whitespace-nowrap text-xs ${
                      activeTab === tab.id
                        ? 'border-teal-600 text-teal-600 font-medium'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <tab.icon className="w-3 h-3" />
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 px-6 pb-6 overflow-y-auto space-y-4 min-h-0">
            {loading ? (
              <p>Loading policy details...</p>
            ) : error ? (
              <p className="text-red-600">{error}</p>
            ) : policy && policyId ? (
              <>
                {activeTab === 'overview' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-4 gap-3">
                      <Card className="bg-green-50 border-green-200">
                        <CardContent className="p-3">
                          <p className="text-xs text-gray-600">Current Version</p>
                          <p className="text-xl font-bold text-green-600">
                            {policy.version.replace('Version ', 'v')}
                          </p>
                          <p className="text-xs text-green-600">Policy Document</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-blue-50 border-blue-200">
                        <CardContent className="p-3">
                          <p className="text-xs text-gray-600">Reading Time</p>
                          <p className="text-xl font-bold text-blue-600">{policy.duration}</p>
                          <p className="text-xs text-blue-600">{policy.size}</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-purple-50 border-purple-200">
                        <CardContent className="p-3">
                          <p className="text-xs text-gray-600">Next Review</p>
                          <p className="text-lg font-bold text-purple-600">{policy.nextReview}</p>
                          <p className="text-xs text-purple-600">Due in 5 months</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-orange-50 border-orange-200">
                        <CardContent className="p-3">
                          <p className="text-xs text-gray-600">Compliance Status</p>
                          <p className="text-sm font-bold text-orange-600">GDPR Compliant</p>
                          <p className="text-xs text-orange-600">Internal</p>
                        </CardContent>
                      </Card>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold mb-2">Policy Description</h3>
                      <div className="border border-gray-200 rounded-lg p-3 bg-gray-50">
                        <p className="text-xs text-gray-700">
                          {policy.category === 'Data Privacy'
                            ? 'Comprehensive data protection policy covering GDPR compliance, data handling procedures, privacy rights, and breach notification protocols for all organizational data processing activities.'
                            : 'Policy details for organizational compliance and governance.'}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold mb-2">Related Policies</h3>
                      <div className="space-y-3">
                        {relatedPolicies.length > 0 ? (
                          relatedPolicies.map((relatedPolicy) => (
                            <div
                              key={relatedPolicy.id}
                              className="border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow cursor-pointer bg-white flex items-center justify-between"
                            >
                              <div>
                                <p className="text-sm font-medium">{relatedPolicy.title}</p>
                                <p className="text-xs text-gray-500">{relatedPolicy.version || 'v1.0'}</p>
                              </div>
                              <Badge
                                variant="outline"
                                className="bg-blue-50 text-blue-600 border-blue-200 text-xs"
                              >
                                Referenced
                              </Badge>
                            </div>
                          ))
                        ) : (
                          <p className="text-xs text-gray-600">No related policies found.</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'content' && <PolicyContentSections policyTitle={policy.document} policyId={policyId} />}
                {activeTab === 'approval' && <ApprovalHistory policyId={policyId} />}
                {activeTab === 'compliance' && <ComplianceReading policyId={policyId} />}
                {activeTab === 'attachments' && <PolicyAttachments policyId={policyId} />}
                {activeTab === 'activity' && <PolicyActivity policyId={policyId} />}
                {activeTab === 'reviews' && <PolicyReviews policyId={policyId} />}
              </>
            ) : (
              <p className="text-gray-600">No policy data available</p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}