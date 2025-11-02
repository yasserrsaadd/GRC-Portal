import { Badge } from '@/components/ui/badge';
import { BsArrowDownRight, BsArrowUpRight, BsDash } from 'react-icons/bs';

export const scores: IScoreLevel[] = [
  {
    value: 'low',
    label: 'Low',
    color: 'var(--success)',
    bgColor: 'oklch(from var(--success) l c h / 0.15)',
  },
  {
    value: 'medium',
    label: 'Medium',
    color: 'var(--warning)',
    bgColor: 'oklch(from var(--warning) l c h / 0.15)',
  },
  {
    value: 'high',
    label: 'High',
    color: 'var(--danger)',
    bgColor: 'oklch(from var(--danger) l c h / 0.15)',
  },
  {
    value: 'critical',
    label: 'Critical',
    color: 'var(--danger-active)',
    bgColor: 'oklch(from var(--danger-active) l c h / 0.3)',
  },
];

/**
 * Utility function to get risk score level based on residual risk value
 */
export const getRiskScoreLevel = (residualRisk: number): IScoreLevel | undefined => {
  if (residualRisk >= 1 && residualRisk <= 3) return scores[0]; // low
  if (residualRisk >= 4 && residualRisk <= 9) return scores[1]; // medium
  if (residualRisk >= 10 && residualRisk <= 15) return scores[2]; // high
  if (residualRisk >= 16 && residualRisk <= 25) return scores[3]; // critical
  return undefined;
};

/**
 * Risk Score Badge Component using shadcn Badge
 */
export const RiskScoreBadge = ({ level }: { level: IScoreLevel }) => {
  return (
    <Badge
      className="flex items-center gap-2 px-4 py-1.5 rounded-full border-0 text-xs font-semibold uppercase"
      style={{
        backgroundColor: level.bgColor,
        color: level.color,
      }}
    >
      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: level.color }} />
      {level.label}
    </Badge>
  );
};

/**
 * Trend Indicator Component
 */
export const TrendIndicator = ({ trend }: { trend: string }) => {
  const trendConfig = {
    Stable: {
      icon: BsDash,
      className: 'bg-warning',
      iconColor: 'var(--bg-1)',
    },
    Increasing: {
      icon: BsArrowUpRight,
      className: 'bg-danger',
      iconColor: 'var(--bg-1)',
    },
    Decreasing: {
      icon: BsArrowDownRight,
      className: 'bg-success',
      iconColor: 'var(--bg-1)',
    },
  };

  const config = trendConfig[trend as keyof typeof trendConfig];
  if (!config) return null;

  const Icon = config.icon;

  return (
    <div className={`w-6 h-6 ${config.className} rounded-lg flex items-center justify-center`}>
      <Icon color={config.iconColor} size={16} />
    </div>
  );
};


export const controlPerformanceData = [
  { title: 'Effective', color: 'var(--success)', value: 100 },
  { title: 'Partially Effective', color: 'var(--success-muted)', value: 200 },
  { title: 'Ineffective', color: 'var(--warning)', value: 300 },
  { title: 'Under Review', color: 'var(--info)', value: 400 },
  { title: 'Overdue Testing', color: 'var(--danger)', value: 500 },
];

export const controlPerformanceBadges = [
  { title: 'Effective', color: 'var(--success)' },
  { title: 'Partially Effective', color: 'var(--success-muted)' },
  { title: 'Ineffective', color: 'var(--warning)' },
  { title: 'Under Review', color: 'var(--info)' },
  { title: 'Overdue Testing', color: 'var(--danger)' },
];

export const openIssuesBadges = [
  { title: 'High Impact', color: 'var(--chart-6)', value: 100 },
  { title: 'Medium Impact', color: 'var(--warning)', value: 200 },
  { title: 'Low Impact', color: 'var(--text-muted)', value: 300 },
  { title: 'Overdue Actions', color: 'var(--danger)', value: 400 },
];