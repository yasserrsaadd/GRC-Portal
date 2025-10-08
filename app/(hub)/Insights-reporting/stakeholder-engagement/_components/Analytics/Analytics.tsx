'use client';
import { useEffect, useState } from 'react';
import DistributionCharts from './DistributionCharts';
import FeedbacksCharts from './FeedbacksCharts';
import SentimentTrend from './SentimentTrend';
import StaticsCards from './StaticsCards';
import Loading from '../common/loading';

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`${API_URL}/stakeholder-interactions/analysis`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${AUTH_TOKEN}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const apiData = await response.json();
        setData(apiData);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Handle loading and error states
  if (loading || !data) return <Loading />;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      <FeedbacksCharts />
      <DistributionCharts data={data} />
      <SentimentTrend />
      <StaticsCards />
    </>
  );
}

export default Analytics;