'use client';
import Requests from '@/lib/api';
import { AnalyticsData } from '@/lib/types/stakeholder.types';
import { useEffect, useState } from 'react';
import { Spinner } from "@/components/ui/spinner";
import DistributionCharts from './DistributionCharts';
import FeedbacksCharts from './FeedbacksCharts';
import SentimentTrend from './SentimentTrend';
import StaticsCards from './StaticsCards';

function Analytics() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const response = await Requests.S3.getAnalytics();

        if (!response) {
          throw new Error('No data received from server');
        }

        setData(response as AnalyticsData);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;

  return (
    <>
      <FeedbacksCharts />
      <DistributionCharts data={data!} />
      <SentimentTrend />
      <StaticsCards />
    </>
  );
}

export default Analytics;
