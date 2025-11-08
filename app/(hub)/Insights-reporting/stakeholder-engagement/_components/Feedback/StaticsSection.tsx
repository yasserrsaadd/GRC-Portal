import type { FeedbackStatics } from '@/lib/types/stakeholder.types';
import StaticsCard from './StaticsCard';

interface StaticsSectionProps {
  staticsData: FeedbackStatics | null;
}

function StaticsSection({ staticsData }: StaticsSectionProps) {
  if (!staticsData) {
    return null;
  }

  const statics = [
    {
      title: 'Total Feedback Items',
      number: staticsData?.totalFeedbacks,
      label: '',
    },
    {
      title: 'Pending Response',
      number: staticsData.pendingResponse,
      label: '',
    },
    {
      title: 'Avg Statisfaction Score',
      number: `${staticsData.avgSatisfactionScore}/5`,
      label: '',
    },
    {
      title: 'Positive Sentiment',
      number: staticsData.positiveSentiment,
      label: '%',
    },
    {
      title: 'Improvements Implemented',
      number: staticsData.improvementsImplemented,
      label: '',
    },
    {
      title: 'Avg Response Time',
      number: staticsData.avgResponseTime,
      label: 'days',
    },
  ];

  return (
    <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {statics.map((stat, i) => (
        <StaticsCard key={i} stat={stat} />
      ))}
    </div>
  );
}

export default StaticsSection;
