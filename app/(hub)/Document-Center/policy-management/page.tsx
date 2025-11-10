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
import { CreatePolicyModal } from './_components/CreatePolicyModal';
import { PolicyDetailsModal } from './_components/PolicyDetailsModal';

// API Response Types
interface ApiPolicy {
  id: number;
  title: string;
  version?: string;
  category: string;
  type?: string;
  status?: string;
  owner?: string;
  next_review?: string;
  last_updated?: string;
}

interface ApiRelease {
  status: string;
  content?: string;
}

interface ApiResponse<T> {
  data: T;
  success?: boolean;
  message?: string;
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
  status: 'Active' | 'Under Review' | 'Needs Review';
  owner: string;
  updatedBy: string;
  nextReview: string;
  lastUpdated: string;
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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch policies from API
  useEffect(() => {
    const fetchPolicies = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await Requests.PolicyManagement.getPolicies();

        if (response && response.data && Array.isArray(response.data.policies)) {
          const transformedPolicies: Policy[] = response.data.policies.map((apiPolicy: ApiPolicy) => ({
            id: apiPolicy.id,
            document: apiPolicy.title || 'Untitled',
            version: apiPolicy.version || 'v1.0',
            duration: '15 min',
            size: 'Unknown',
            category: apiPolicy.category || 'Uncategorized',
            categorySubtitle: apiPolicy.type || '',
            status: (apiPolicy.status || 'Needs Review') as 'Active' | 'Under Review' | 'Needs Review',
            owner: apiPolicy.owner || 'Unknown',
            updatedBy: 'updated N/A',
            nextReview: apiPolicy.next_review || 'Unknown',
            lastUpdated: apiPolicy.last_updated
              ? `Last: ${new Date(apiPolicy.last_updated).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'numeric',
                  day: 'numeric',
                })}`
              : 'Last: Unknown',
          }));
          setPolicies(transformedPolicies);
        } else {
          setError('No policies found1');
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
      value: policies.length.toString(),
      icon: FileText,
      color: '#3b82f6',
    },
    {
      label: 'Active',
      value: policies.filter((p) => p.status === 'Active').length.toString(),
      icon: CheckCircle,
      color: '#10b981',
    },
    {
      label: 'Needs Review',
      value: policies.filter((p) => p.status === 'Needs Review').length.toString(),
      icon: AlertCircle,
      color: '#ef4444',
    },
    {
      label: 'Under Review',
      value: policies.filter((p) => p.status === 'Under Review').length.toString(),
      icon: Clock,
      color: '#f59e0b',
    },
  ];
  const [filteredPolicies, setFilteredPolicies] = useState<Policy[]>([]);
  useEffect(()=>{
    const filteredPoliciesinside = policies.filter((policy) => {
      const matchesSearch =
        policy.document.toLowerCase().includes(searchQuery.toLowerCase()) ||
        policy.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        policy.owner.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = filterStatus === 'All Policies' || policy.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
    console.log(filteredPoliciesinside);

    if(filteredPoliciesinside.length === 0){
      setFilteredPolicies(policies);
      return;
    }
    setFilteredPolicies(filteredPoliciesinside);
  },[policies,searchQuery,filterStatus]);
  // const filteredPolicies = policies.filter((policy) => {
  //   const matchesSearch =
  //     policy.document.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //     policy.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //     policy.owner.toLowerCase().includes(searchQuery.toLowerCase());

  //   const matchesStatus = filterStatus === 'All Policies' || policy.status === filterStatus;
  //   return matchesSearch && matchesStatus;
  // });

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

    try {
      const response = await Requests.PolicyManagement.getPolicyReleases(policy.id);
      const releases = response && response.data ? response.data : [];

      const activeRelease = releases.find((release: ApiRelease) => release.status === 'Active');

      if (activeRelease?.content) {
        const blob = new Blob([activeRelease.content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${policy.document}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } else {
        alert(`No active release found for ${policy.document}`);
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
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          {loading ? (
            <p className="text-gray-600">Loading policies...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : filteredPolicies.length === 0 ? (
            <p className="text-gray-500">No policies found</p>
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

      <CreatePolicyModal open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen} />

      <PolicyDetailsModal
        open={isPolicyDetailsOpen}
        onOpenChange={handlePolicyDetailsChange}
        policyId={selectedPolicyId}
      />
    </div>
  );
};

export default PolicyManagement;