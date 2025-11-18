'use client';

import { Spinner } from '@/components/ui/spinner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Requests from '@/lib/api';
import type { ResultsTabValue } from '@/lib/types/questionnaire.types';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Analytics from './Analytics';
import Response from './Response';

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
      try {
        setLoading(true);

        const [responsesRes, analyticsRes] = await Promise.all([
          Requests.S3.getSurveyResponses(surveyId),
          Requests.S3.getSurveyAnalytics(surveyId),
        ]);

        if (!responsesRes) {
          throw new Error('No responses data received');
        }
        if (!analyticsRes) {
          throw new Error('No analytics data received');
        }

        setResponse(responsesRes);
        setAnalytics(analyticsRes);

        if (responsesRes && responsesRes.length > 0) {
          const firstResponse = responsesRes[0];
          setSurveyInfo({
            title: firstResponse.survey.title,
            target: firstResponse.survey.target || '',
            createdAt: firstResponse.survey.createdAt || '',
            totalResponses: responsesRes.length,
          });
        } else {
          setSurveyInfo({
            title: 'Survey Is Not Available',
            target: '',
            createdAt: '',
            totalResponses: 0,
          });
        }
      } catch (err: any) {
        console.error('Fetch error:', err);
        setSurveyInfo(null);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [surveyId]);

  if (loading) {
    return (
      <div className="h-64 flex justify-center items-center">
        <Spinner className="text-primary size-8" />
      </div>
    );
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

  const noResponsesMessage =
    surveyInfo.totalResponses === 0 ? (
      <p className="text-muted mt-4">No responses yet. Share the survey to collect data!</p>
    ) : null;

  return (
    <Tabs defaultValue="analytics" className="mt-8 flex flex-col">
      <TabsList className="flex justify-between w-full h-auto gap-4 p-4 bg-background border border-border items-start">
        <div className="flex-1">
          <h2 className="text-2xl font-bold" suppressHydrationWarning>
            {surveyInfo.title}
          </h2>
          <p suppressHydrationWarning className="text-secondery">
            {surveyInfo.totalResponses} {surveyInfo.totalResponses === 1 ? 'response' : 'responses'}
          </p>
          {noResponsesMessage}
        </div>

        <div className="flex-shrink-0 border-b border-border">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="px-4 data-[state=active]:text-white py-2 cursor-pointer text-[16px] data-[state=active]:border-b data-[state=active]:border-b-accent rounded-none hover:bg-bg-4 data-[state=active]:bg-primary dark:hover:bg-primary-hover transition-all duration-300"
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
