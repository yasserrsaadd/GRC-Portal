'use client';
import { useEffect, useState } from 'react';
import Loading from '../common/loading';
import FeedbackTable from './FeedbackTable';
import FeedbackTrends from './FeedbackTrends';
import StaticsSection from './StaticsSection';

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

function Feedback() {
  const [overview, setOverview] = useState(null);
  const [feedbacks, setFeedbacks] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [overviewRes, feedbacksRes] = await Promise.all([
          fetch(`${API_URL}/feedbacks/overview`, {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${AUTH_TOKEN}`,
            },
          }),
          fetch(`${API_URL}/feedbacks`, {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${AUTH_TOKEN}`,
            },
          }),
        ]);

        if (!overviewRes.ok) {
          throw new Error('Failed to fetch overview data');
        }
        if (!feedbacksRes.ok) {
          throw new Error('Failed to fetch feedbacks data');
        }

        const overviewData = await overviewRes.json();
        const feedbacksData = await feedbacksRes.json();

        setOverview(overviewData);
        setFeedbacks(feedbacksData);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Handle loading and error states
  if (loading || !overview || !feedbacks) return <Loading />;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      <StaticsSection staticsData={overview} />
      <FeedbackTable feedbacks={feedbacks} />
      <FeedbackTrends trendsData={overview} />
    </>
  );
}

export default Feedback;
