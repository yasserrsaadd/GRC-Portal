import Link from 'next/link';
import { Button } from '@/components/common';
import SurveysSection from './SurveysSection';

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

async function Questionnaire() {
  //fetch surveys
  const response = await fetch(`${API_URL}/surveys`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${AUTH_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error('Faild to fetch data');
  }
  const surveys = await response.json();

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
