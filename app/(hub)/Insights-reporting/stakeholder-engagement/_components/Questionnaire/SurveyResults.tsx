'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { ResultsTabValue } from '@/lib/types/questionnaire.types';
import Loading from '../common/loading';
import Analytics from './Analytics';
import Response from './Response';

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

const tabs: { value: ResultsTabValue; label: string }[] = [
  { value: 'analytics', label: 'Analytics' },
  { value: 'response', label: 'Response' },
];

function SurveyResults() {
  const params = useParams();
  const surveyId = params?.id as string;

  const [response, setResponse] = useState<any>(null);
  const [analytics, setAnalytics] = useState<any>(null);
  const [surveyInfo, setSurveyInfo] = useState<{
    title: string;
    target: string;
    createdAt: string;
    totalResponses: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!surveyId) {
      setLoading(false);
      return;
    }

    async function fetchData() {
      setLoading(true);
      try {
        const [responsesRes, analyticsRes] = await Promise.all([
          fetch(`${API_URL}/surveys/${surveyId}/responses`, {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${AUTH_TOKEN}`,
            },
          }),
          fetch(`${API_URL}/analytics/${surveyId}/completion`, {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${AUTH_TOKEN}`,
            },
          }),
        ]);

        if (!responsesRes.ok) throw new Error('Failed to fetch responses');
        if (!analyticsRes.ok) throw new Error('Failed to fetch analytics');

        const responsesData = await responsesRes.json();
        const analyticsData = await analyticsRes.json();

        setResponse(responsesData);
        setAnalytics(analyticsData);

        if (responsesData && responsesData.length > 0) {
          const firstResponse = responsesData[0];
          setSurveyInfo({
            title: firstResponse.survey.title,
            target: firstResponse.survey.target || '',
            createdAt: firstResponse.survey.createdAt || '',
            totalResponses: responsesData.length,
          });
        } else {
          setSurveyInfo({
            title: 'Survey Is Not Available',
            target: '',
            createdAt: '',
            totalResponses: 0,
          });
        }
      } catch (error) {
        setSurveyInfo(null);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [surveyId]);

  if (loading) {
    return <Loading />;
  }

  if (!surveyInfo) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-lg text-muted">Failed to load survey data. Please try again.</p>
      </div>
    );
  }

  const renderTabContent = (value: ResultsTabValue) => {
    switch (value) {
      case 'analytics':
        return <Analytics survey={response} analytics={analytics} surveyInfo={surveyInfo} />;
      case 'response':
        return <Response survey={response} analytics={analytics} surveyInfo={surveyInfo} />;
      default:
        return null;
    }
  };

  const formattedDate = surveyInfo.createdAt
    ? new Date(surveyInfo.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Date not available';

  const noResponsesMessage =
    surveyInfo.totalResponses === 0 ? (
      <p className="text-muted mt-4">No responses yet. Share the survey to collect data!</p>
    ) : null;

  return (
    <Tabs defaultValue="analytics" className="mt-8 flex flex-col">
      <TabsList className="flex justify-between w-full h-auto gap-4 p-4 bg-white dark:bg-[#161616] border border-subtle items-start">
        <div className="flex-1">
          <h2 className="text-2xl font-bold" suppressHydrationWarning>
            {surveyInfo.title}
          </h2>
          <p suppressHydrationWarning className="text-secondery">
            {formattedDate} • {surveyInfo.totalResponses}{' '}
            {surveyInfo.totalResponses === 1 ? 'response' : 'responses'}
          </p>
          {noResponsesMessage}
        </div>

        <div className="flex-shrink-0 border-b border-subtle">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="text-muted px-4 py-2 cursor-pointer text-[16px] data-[state=active]:border-b data-[state=active]:border-b-accent rounded-none hover:bg-[#F8F9FA] dark:data-[state=active]:bg-accent dark:hover:bg-accent-hover transition-all duration-300"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </div>
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value} className="mt-5">
          {renderTabContent(tab.value)}
        </TabsContent>
      ))}
    </Tabs>
  );
}

export default SurveyResults;
