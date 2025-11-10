'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import Requests from '@/lib/api';
import { AlertCircle, CheckCircle, Clock, Download, Eye, FileText, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
// import { CreatePolicyModal } from './_components/CreatePolicyModal';

// API Response Types
interface LastRelease {
  id: string;
  version: string;
  size: number;
  reading_time: number;
  status: string;
  created_at: string;
  updated_at: string;
}

interface ApiPolicy {
  id: number;
  title: string;
  type: string;
  category: string;
  department: string;
  compliance: string;
  priority: string;
  confidentiality: string;
  review_period: number | null;
  last_review_at: string | null;
  next_review_at: string | null;
  created_at: string;
  updated_at: string;
  last_release: LastRelease | null;
}

interface Overview {
  total_policies: number;
  needs_review: number;
  under_review: number;
  approved: number;
  rejected: number;
  active: number;
  archived: number;
}

interface ApiResponse {
  overview: Overview;
  policies: ApiPolicy[];
  pagination: {
    page: number;
    page_count: number;
  };
}

// Internal Page Types
interface Policy {
  id: number;
  document: string;
  version: string;
  duration: string;
  size: string;
  category: string;
  categorySubtitle: string;
  status: 'Active' | 'Under Review' | 'Needs Review' | 'Archived' | 'Approved' | 'Rejected';
  owner: string;
  updatedBy: string;
  nextReview: string;
  lastUpdated: string;
  releaseId?: string;
  department: string;
  priority: string;
}

interface StatCard {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
}

const PolicyManagement = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All Policies');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedPolicyId, setSelectedPolicyId] = useState<number | null>(null);
  const [isPolicyDetailsOpen, setIsPolicyDetailsOpen] = useState(false);
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [overview, setOverview] = useState<Overview>({
    total_policies: 0,
    needs_review: 0,
    under_review: 0,
    approved: 0,
    rejected: 0,
    active: 0,
    archived: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Helper function to determine policy status
  const getPolicyStatus = (policy: ApiPolicy): Policy['status'] => {
    if (!policy.last_release) {
      return 'Needs Review';
    }

    const releaseStatus = policy.last_release.status;

    // Map release status to policy status
    switch (releaseStatus) {
      case 'Active':
        return 'Active';
      case 'Under Review':
        return 'Under Review';
      case 'Archived':
        return 'Archived';
      case 'Approved':
        return 'Approved';
      case 'Rejected':
        return 'Rejected';
      default:
        return 'Needs Review';
    }
  };

  // Helper function to format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  // Fetch policies from API
  useEffect(() => {
    const fetchPolicies = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await Requests.PolicyManagement.getPolicies();

        if (response?.data) {
          const apiData: ApiResponse = response.data;

          // Set overview stats
          setOverview(apiData.overview);

          // Transform policies
          if (Array.isArray(apiData.policies)) {
            const transformedPolicies: Policy[] = apiData.policies.map((apiPolicy: ApiPolicy) => {
              const status = getPolicyStatus(apiPolicy);
              const lastRelease = apiPolicy.last_release;

              return {
                id: apiPolicy.id,
                document: apiPolicy.title,
                version: lastRelease?.version || 'No Release',
                duration: lastRelease ? `${lastRelease.reading_time} min` : '-',
                size: lastRelease ? formatFileSize(lastRelease.size) : '-',
                category: apiPolicy.category,
                categorySubtitle: apiPolicy.type,
                status,
                owner: apiPolicy.department,
                updatedBy: lastRelease
                  ? `Updated ${new Date(lastRelease.updated_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}`
                  : 'Not updated',
                nextReview: apiPolicy.next_review_at
                  ? new Date(apiPolicy.next_review_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })
                  : 'Not scheduled',
                lastUpdated: `Last: ${new Date(apiPolicy.updated_at).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}`,
                releaseId: lastRelease?.id,
                department: apiPolicy.department,
                priority: apiPolicy.priority,
              };
            });
            setPolicies(transformedPolicies);
          } else {
            setError('Invalid response format');
          }
        } else {
          setError('No data received from server');
        }
      } catch (err) {
        console.error('Failed to fetch policies:', err);
        setError('Failed to fetch policies');
      } finally {
        setLoading(false);
      }
    };

    fetchPolicies();
  }, []);

  const stats: StatCard[] = [
    {
      label: 'Total Policies',
      value: overview.total_policies.toString(),
      icon: FileText,
      color: '#3b82f6',
    },
    {
      label: 'Active',
      value: overview.active.toString(),
      icon: CheckCircle,
      color: '#10b981',
    },
    {
      label: 'Needs Review',
      value: overview.needs_review.toString(),
      icon: AlertCircle,
      color: '#ef4444',
    },
    {
      label: 'Under Review',
      value: overview.under_review.toString(),
      icon: Clock,
      color: '#f59e0b',
    },
  ];

  // Filter policies
  const filteredPolicies = policies.filter((policy) => {
    const matchesSearch =
      policy.document.toLowerCase().includes(searchQuery.toLowerCase()) ||
      policy.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      policy.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      policy.owner.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === 'All Policies' || policy.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleViewPolicy = (policy: Policy) => {
    setSelectedPolicyId(policy.id);
    setIsPolicyDetailsOpen(true);
  };

  const handlePolicyDetailsChange = (open: boolean) => {
    setIsPolicyDetailsOpen(open);
    if (!open) setSelectedPolicyId(null);
  };

  const handleDownloadPolicy = async (policy: Policy, e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (!policy.releaseId) {
      alert(`No release available for ${policy.document}`);
      return;
    }

    try {
      const response = await Requests.PolicyManagement.getRelease(policy.releaseId);
      const release = response?.data;

      if (release?.content) {
        const blob = new Blob([release.content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${policy.document}_${policy.version}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } else {
        alert(`No content available for ${policy.document}`);
      }
    } catch (err) {
      console.error('Failed to download policy:', err);
      alert(`Failed to download ${policy.document}`);
    }
  };

  const getStatusBadgeClass = (status: string): string => {
    switch (status) {
      case 'Active':
        return 'bg-green-50 text-green-600 border-0';
      case 'Under Review':
        return 'bg-yellow-50 text-yellow-600 border-0';
      case 'Needs Review':
        return 'bg-red-50 text-red-600 border-0';
      case 'Approved':
        return 'bg-blue-50 text-blue-600 border-0';
      case 'Rejected':
        return 'bg-red-50 text-red-700 border-0';
      case 'Archived':
        return 'bg-gray-50 text-gray-600 border-0';
      default:
        return 'bg-gray-50 text-gray-600 border-0';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-teal-600">Policy Management</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-sm border border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 font-normal mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold" style={{ color: stat.color }}>
                    {stat.value}
                  </p>
                </div>
                <div>
                  <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Policy Management Section */}
      <Card>
        <CardContent className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Policy Management</h2>
            <Button
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-teal-600 hover:bg-teal-700 text-white"
            >
              + Create Policy
            </Button>
          </div>

          {/* Search and Filter */}
          <div className="flex gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search policies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[180px] h-10 bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="All Policies">All Policies</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Under Review">Under Review</SelectItem>
                <SelectItem value="Needs Review">Needs Review</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
                <SelectItem value="Archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          {loading ? (
            <div className='flex-center'>
              <Spinner className='size-8' />
            </div>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : filteredPolicies.length === 0 ? (
            <p className="text-gray-500">No policies found for "{searchQuery}"</p>
          ) : (
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 hover:bg-gray-50">
                    <TableHead className="font-medium text-gray-700">Document</TableHead>
                    <TableHead className="font-medium text-gray-700">Category</TableHead>
                    <TableHead className="font-medium text-gray-700">Status</TableHead>
                    <TableHead className="font-medium text-gray-700">Owner</TableHead>
                    <TableHead className="font-medium text-gray-700">Next Review</TableHead>
                    <TableHead className="font-medium text-gray-700 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPolicies.map((policy) => (
                    <TableRow
                      key={policy.id}
                      className="hover:bg-gray-50 border-b cursor-pointer"
                      onClick={() => handleViewPolicy(policy)}
                    >
                      <TableCell className="py-4">
                        <div className="flex items-start gap-3">
                          <div className="w-1 h-14 bg-red-500 rounded-sm flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm text-gray-900">{policy.document}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              • {policy.version} • {policy.duration} • {policy.size}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{policy.category}</p>
                          {policy.categorySubtitle && (
                            <p className="text-xs text-gray-500 mt-0.5">{policy.categorySubtitle}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <div>
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-medium ${getStatusBadgeClass(
                              policy.status
                            )}`}
                          >
                            {policy.status}
                          </span>
                          <p className="text-xs text-gray-400 mt-1.5">{policy.updatedBy}</p>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <p className="text-sm text-gray-900">{policy.owner}</p>
                      </TableCell>
                      <TableCell className="py-4">
                        <div>
                          <p className="text-sm text-gray-900">{policy.nextReview}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{policy.lastUpdated}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-right py-4">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewPolicy(policy);
                            }}
                            className="h-8 w-8 text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                            title="View policy"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => handleDownloadPolicy(policy, e)}
                            className="h-8 w-8 text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                            title="Download policy"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* <CreatePolicyModal open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen} /> */}
    </div>
  );
};

export default PolicyManagement;