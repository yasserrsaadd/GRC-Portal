'use client';
import { Button } from '@/components/common';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Loading from '../common/loading';
import SurveysSection from './SurveysSection';

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

function Questionnaire() {
  const [surveys, setSurveys] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchSurveys() {
      try {
        const response = await fetch(`${API_URL}/surveys`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${AUTH_TOKEN}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        setSurveys(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchSurveys();
  }, []);

  // Handle loading and error states
  if (loading || !surveys) return <Loading />;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="">
      <div className="w-full flex justify-end pr-10">
        <Link href="/Insights-reporting/stakeholder-engagement/create-survey">
          <Button variant="PRIMARY">Create Questionnaire</Button>
        </Link>
      </div>
      <SurveysSection surveys={surveys} />
    </div>
  );
}

export default Questionnaire;
