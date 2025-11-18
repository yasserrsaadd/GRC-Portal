'use client';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import Requests from '@/lib/api';
import { Survey } from '@/lib/types/questionnaire.types';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import SurveysSection from './SurveysSection';

function Questionnaire() {
  const [surveys, setSurveys] = useState<Survey[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSurveys() {
      try {
        setLoading(true);
        setError(null);

        const response = await Requests.S3.getSurveys();

        if (!response) {
          throw new Error('No surveys data received');
        }

        setSurveys(response);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    }

    fetchSurveys();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;

  return (
    <div>
      <div className="w-full flex justify-end pr-10">
        <Link href="/Insights-reporting/stakeholder-engagement/create-survey">
          <Button className="dark:text-white">Create Questionnaire</Button>
        </Link>
      </div>
      <SurveysSection surveys={surveys} />
    </div>
  );
}

export default Questionnaire;
