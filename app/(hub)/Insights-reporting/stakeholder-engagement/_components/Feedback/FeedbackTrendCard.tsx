import type { FeedbackTrend } from '@/lib/types/stakeholder.types';

interface FeedbackTrendCardProps {
  card: FeedbackTrend;
}

function FeedbackTrendCard({ card }: FeedbackTrendCardProps) {
  const { icon: Icon, value, label, title } = card;
  return (
    <div className="border-r border-subtle p-4 flex flex-col items-center gap-3 border-b lg:border-b-0">
      <div className="flex items-center gap-2 text-4xl font-semibold text-primary">
        <Icon className="text-2xl text-primary" />
        {value}
        <span>{label}</span>
      </div>
      <p className="text-center text-secondery">{title}</p>
    </div>
  );
}

export default FeedbackTrendCard;
