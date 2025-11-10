'use client';

import { Button } from '@/components/ui/button';
import { PolicyManagementAPI, Release } from '@/lib/api/policy-management';
import { useEffect, useState } from 'react';
import { FileText, ExternalLink, Eye } from 'lucide-react';

interface PolicySection {
  id: string;
  title: string;
  lastUpdated: string;
  pages: string;
  lineRange?: { start: number; end: number };
}

interface SectionInfo {
  title: string;
  startLine: number;
}

interface PolicyContentSectionsProps {
  policyId: number;
  policyTitle: string;
}

export function PolicyContentSections({ policyId, policyTitle }: PolicyContentSectionsProps) {
  const [activeRelease, setActiveRelease] = useState<Release | null>(null);
  const [policySections, setPolicySections] = useState<PolicySection[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPolicyContent();
  }, [policyId]);

  const fetchPolicyContent = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Fetch all releases for the policy
      const releasesResponse = await PolicyManagementAPI.getPolicyReleases(policyId);

      if (!releasesResponse.success || !releasesResponse.data) {
        throw new Error('Failed to fetch policy content');
      }

      // Find the active release
      const active = releasesResponse.data.find(r => r.status === 'Active');
      
      if (active) {
        setActiveRelease(active);

        // If the release has content, parse it into sections
        if (active.content) {
          const sections = parseContentIntoSections(active.content, active.updated_at);
          setPolicySections(sections);
        } else {
          // If no content but has document URL, create generic sections
          setPolicySections(createGenericSections(active.updated_at));
        }
      } else {
        // No active release, check for approved releases
        const approved = releasesResponse.data.find(r => r.status === 'Approved');
        if (approved) {
          setActiveRelease(approved);
          if (approved.content) {
            const sections = parseContentIntoSections(approved.content, approved.updated_at);
            setPolicySections(sections);
          } else {
            setPolicySections(createGenericSections(approved.updated_at));
          }
        } else {
          setPolicySections([]);
        }
      }
    } catch (err) {
      console.error('Error fetching policy content:', err);
      setError(err instanceof Error ? err.message : 'Failed to load policy content');
    } finally {
      setIsLoading(false);
    }
  };

  const parseContentIntoSections = (content: string, lastUpdated: string): PolicySection[] => {
    // Split content by common section headers
    const lines = content.split('\n');
    const sections: PolicySection[] = [];
    let currentSection: SectionInfo | null = null;
    let sectionCount = 0;

    lines.forEach((line, index) => {
      // Detect section headers (lines that might be titles)
      const trimmedLine = line.trim();
      
      // Common patterns for section headers
      const isHeader = 
        /^#+ /.test(trimmedLine) || // Markdown headers
        /^\d+\.\s+[A-Z]/.test(trimmedLine) || // Numbered sections
        /^[A-Z][A-Za-z\s]{10,50}$/.test(trimmedLine) || // Title case lines
        /^[A-Z\s]{10,}$/.test(trimmedLine); // All caps

      if (isHeader && trimmedLine.length > 5 && trimmedLine.length < 100) {
        // Save previous section if exists
        if (currentSection) {
          const section: SectionInfo = currentSection;
          const pageStart = Math.floor(section.startLine / 50) + 1;
          const pageEnd = Math.floor(index / 50) + 1;
          
          sections.push({
            id: `section-${sectionCount}`,
            title: section.title,
            lastUpdated: formatDate(lastUpdated),
            pages: pageStart === pageEnd ? `Page ${pageStart}` : `Pages ${pageStart}-${pageEnd}`,
            lineRange: { start: section.startLine, end: index },
          });
          sectionCount++;
        }

        // Start new section
        currentSection = {
          title: trimmedLine.replace(/^#+\s+/, '').replace(/^\d+\.\s+/, ''),
          startLine: index,
        };
      }
    });

    // Add last section
    if (currentSection) {
      const section: SectionInfo = currentSection;
      const pageStart = Math.floor(section.startLine / 50) + 1;
      const pageEnd = Math.floor(lines.length / 50) + 1;
      
      sections.push({
        id: `section-${sectionCount}`,
        title: section.title,
        lastUpdated: formatDate(lastUpdated),
        pages: pageStart === pageEnd ? `Page ${pageStart}` : `Pages ${pageStart}-${pageEnd}`,
        lineRange: { start: section.startLine, end: lines.length },
      });
    }

    // If no sections detected, create default sections
    if (sections.length === 0) {
      return createGenericSections(lastUpdated);
    }

    return sections;
  };

  const createGenericSections = (lastUpdated: string): PolicySection[] => {
    return [
      {
        id: 'section-1',
        title: 'Introduction & Scope',
        lastUpdated: formatDate(lastUpdated),
        pages: 'Pages 1-3',
      },
      {
        id: 'section-2',
        title: 'Policy Details',
        lastUpdated: formatDate(lastUpdated),
        pages: 'Pages 4-8',
      },
      {
        id: 'section-3',
        title: 'Implementation',
        lastUpdated: formatDate(lastUpdated),
        pages: 'Pages 9-12',
      },
      {
        id: 'section-4',
        title: 'Compliance & Enforcement',
        lastUpdated: formatDate(lastUpdated),
        pages: 'Pages 13-16',
      },
    ];
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  const handleViewFullDocument = () => {
    if (activeRelease?.document_url) {
      window.open(activeRelease.document_url, '_blank');
    } else {
      alert('No document available for this policy');
    }
  };

  const handleViewSection = (section: PolicySection) => {
    if (activeRelease?.document_url) {
      // Open document (could add section anchors if supported)
      window.open(activeRelease.document_url, '_blank');
    } else if (activeRelease?.content && section.lineRange) {
      // Show section content in alert (you could create a modal instead)
      const lines = activeRelease.content.split('\n');
      const sectionContent = lines
        .slice(section.lineRange.start, section.lineRange.end)
        .join('\n');
      alert(`Section: ${section.title}\n\n${sectionContent.substring(0, 500)}...`);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold">Policy Sections</h3>
        </div>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold">Policy Sections</h3>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Header with View Full Document button */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold">Policy Sections</h3>
        <Button
          onClick={handleViewFullDocument}
          disabled={!activeRelease?.document_url}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 text-sm rounded-md disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          <Eye className="w-4 h-4 mr-2" />
          View Full Document
        </Button>
      </div>

      {/* Release Info */}
      {activeRelease && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-600" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                Current Version: {activeRelease.version}
              </p>
              <p className="text-xs text-gray-600">
                Status: <span className="font-medium text-blue-700">{activeRelease.status}</span>
                {activeRelease.activated_at && (
                  <> • Activated: {formatDate(activeRelease.activated_at)}</>
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Policy Sections List */}
      {policySections.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600">No sections available</p>
          <p className="text-xs text-gray-500 mt-1">
            {activeRelease 
              ? 'This policy document has no parsed sections yet'
              : 'No active release found for this policy'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {policySections.map((section) => (
            <div
              key={section.id}
              onClick={() => handleViewSection(section)}
              className="border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow cursor-pointer bg-white hover:border-teal-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold text-gray-900">{section.title}</h4>
                    <ExternalLink className="w-3 h-3 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Last Updated: {section.lastUpdated}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">{section.pages}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Section Summary */}
      {policySections.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-600">
            Total Sections: {policySections.length}
          </p>
        </div>
      )}

      {/* DocVault Integration */}
      <div className="mt-4">
        <h3 className="text-base font-semibold mb-2">Document Management</h3>
        <div className="bg-blue-50 rounded-lg p-3">
          <p className="text-sm text-gray-700">
            This policy is managed through the Policy Management System with automatic version control,
            approval workflows, and audit trails. All changes are tracked and previous versions are archived.
          </p>
          {activeRelease && (
            <div className="mt-2 pt-2 border-t border-blue-200">
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span>Version: {activeRelease.version}</span>
                <span>Status: {activeRelease.status}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}