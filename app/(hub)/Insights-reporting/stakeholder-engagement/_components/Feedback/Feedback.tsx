'use client';

import Requests from '@/lib/api';
import { FeedbackStatics } from '@/lib/types/stakeholder.types';
import { useEffect, useState } from 'react';
import { Spinner } from "@/components/ui/spinner";
import FeedbackTable from './FeedbackTable';
import FeedbackTrends from './FeedbackTrends';
import StaticsSection from './StaticsSection';

function Feedback() {
  const [overview, setOverview] = useState<FeedbackStatics | null>(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const [overviewRes, feedbacksRes] = await Promise.all([
          Requests.S3.getFeedbacksOverview(),
          Requests.S3.getFeedbacks(),
        ]);

        setOverview(overviewRes);
        setFeedbacks(feedbacksRes);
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
      <StaticsSection staticsData={overview} />
      <FeedbackTable feedbacks={feedbacks} />
      <FeedbackTrends trendsData={overview} />
    </>
  );
}

export default Feedback;
