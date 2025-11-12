'use client';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Requests from '@/lib/api';
import { ArrowLeft } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import Activity from '../_components/activity';
import Documents from '../_components/documents';
import Overview from '../_components/overview';
import Review from '../_components/Review';
import Approval from '../_components/aproval';
import Content from '../_components/content';
import { PolicyDetails } from "@/lib/types";

function PolicyDetailsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const policyId = searchParams.get('id');
  const currentTab = searchParams.get('tab') || 'overview';

  const [policyDetails, setPolicyDetails] = useState<PolicyDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!policyId) {
      setError('No policy ID provided');
      setLoading(false);
      return;
    }

    const fetchPolicyDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await Requests.PolicyManagement.getPolicy(Number(policyId));
        if (response) {
          setPolicyDetails(response);
        } else {
          setError('Failed to load policy details');
        }
      } catch (err) {
        console.error('Error fetching policy details:', err);
        setError('Failed to load policy details');
      } finally {
        setLoading(false);
      }
    };

    fetchPolicyDetails();
  }, [policyId]);

  const handleTabChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', value);
    router.push(`?${params.toString()}`);
  };

  const handleBack = () => {
    router.push('/Document-Center/policy-management');
  };

  const handleAttachmentsUpdate = async () => {
    if (!policyId) return;

    try {
      const response = await Requests.PolicyManagement.getPolicy(Number(policyId));
      if (response?.data) {
        setPolicyDetails(response.data);
      }
    } catch (err) {
      console.error('Error refreshing policy details:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[500px]">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (error || !policyDetails) {
    return (
      <div className="p-6">
        <Button variant="ghost" onClick={handleBack} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Policies
        </Button>
        <div className="text-center text-red-600">
          <p>{error || 'Policy not found'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={handleBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-primary">{policyDetails.title}</h1>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={currentTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-6 bg-background h-full border border-border-main p-1">
          <TabsTrigger value="overview" className='data-[state=active]:bg-active-tabs dark:data-[state=active]:bg-active-tabs'>Overview</TabsTrigger>
          <TabsTrigger value="content" className='data-[state=active]:bg-active-tabs dark:data-[state=active]:bg-active-tabs'>Content & Sections</TabsTrigger>
          <TabsTrigger value="approval" className='data-[state=active]:bg-active-tabs dark:data-[state=active]:bg-active-tabs'>Approval History</TabsTrigger>
          <TabsTrigger value="attachments" className='data-[state=active]:bg-active-tabs dark:data-[state=active]:bg-active-tabs'>Attachments</TabsTrigger>
          <TabsTrigger value="activity" className='data-[state=active]:bg-active-tabs dark:data-[state=active]:bg-active-tabs'>Activity</TabsTrigger>
          <TabsTrigger value="reviews" className='data-[state=active]:bg-active-tabs dark:data-[state=active]:bg-active-tabs'>Reviews</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Overview policyDetails={policyDetails} loading={loading} />
        </TabsContent>
        <TabsContent value="content">
          <Content policyDetails={policyDetails} loading={loading} />
        </TabsContent>
        <TabsContent value="approval">
          <Approval policyDetails={policyDetails} />
        </TabsContent>
        <TabsContent value="attachments">
          <Documents policyDetails={policyDetails} onAttachmentsUpdate={handleAttachmentsUpdate} />
        </TabsContent>
        <TabsContent value="activity">
          <Activity policyDetails={policyDetails} />
        </TabsContent>
        <TabsContent value="reviews">
          <Review />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function PolicyDetailsPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[500px]">
        <Spinner className="size-8" />
      </div>
    }>
      <PolicyDetailsContent />
    </Suspense>
  );
}
