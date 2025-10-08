import type { AnalyticsProps } from '@/lib/types/questionnaire.types';
import CompletionRate from './CompletionRate';
import QuestionAnalysis from './QuestionAnalysis';
import SurveyOverview from './SurveyOverview';

function Analytics({ survey, analytics, surveyInfo }: AnalyticsProps) {
  const safeSurveyInfo =
    surveyInfo ||
    (survey && survey.length > 0
      ? {
          title: survey[0]?.survey?.title || 'Survey Title Not Available',
          target: survey[0]?.survey?.target || '',
          createdAt: survey[0]?.survey?.createdAt || '',
          totalResponses: survey.length,
        }
      : {
          title: 'Survey Title Not Available',
          target: '',
          createdAt: '',
          totalResponses: 0,
        });

  return (
    <>
      <SurveyOverview survey={survey} analytics={analytics} surveyInfo={safeSurveyInfo} />
      <CompletionRate analytics={analytics} />
      <QuestionAnalysis analytics={analytics} />
    </>
  );
}

export default Analytics;
