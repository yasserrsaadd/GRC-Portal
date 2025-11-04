'use client';

import type { Survey } from '@/lib/types/questionnaire.types';
import Link from 'next/link';

interface SurveysSectionProps {
  surveys: Survey[] | null;
}

function SurveysSection({ surveys }: SurveysSectionProps) {
  if (!surveys || surveys.length === 0) {
    return (
      <div className="mt-5 text-center py-8">
        <p className="text-secondery">No surveys available yet.</p>
      </div>
    );
  }

  return (
    <div className="mt-5">
      {surveys.map((survey) => (
        <Link
          href={`/Insights-reporting/stakeholder-engagement/survey-details/${survey._id}`}
          key={survey._id}
          className="block bg-white dark:bg-bg-2 p-4 rounded-lg shadow-md mb-4 cursor-pointer hover:bg-primary-muted/30 transition-all duration-200 dark:hover:bg-primary-hover"
        >
          <h3 className="text-lg font-semibold">{survey.title}</h3>
          <p className="text-secondery mt-2">{survey.description}</p>
          <p className="text-secondery mt-2">Target: {survey.target}</p>
          <p className="text-secondery mt-2">
            One Time Response: {survey.oneTimeresponse ? 'Yes' : 'No'}
          </p>
          <p className="text-secondery mt-2">Active: {survey.isActive ? 'Yes' : 'No'}</p>
        </Link>
      ))}
    </div>
  );
}

export default SurveysSection;
