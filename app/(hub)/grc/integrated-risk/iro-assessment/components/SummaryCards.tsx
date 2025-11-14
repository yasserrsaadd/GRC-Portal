'use client';

import { Card, CardContent } from '@/components/ui/card';
import type { ComponentType, SVGProps } from 'react';
import { memo } from 'react';
import { FiAlertCircle, FiClock, FiTrendingUp, FiX } from 'react-icons/fi';

interface RiskSummaryCardsProps {
  totalRisks: number;
  criticalRisks: number;
  outsideAppetite: number;
  overdueReviews: number;
}

type SummaryItemId = 'total' | 'critical' | 'outside' | 'overdue';

interface SummaryItem {
  id: SummaryItemId;
  value: number;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  bg: string;
  text: string;
}

const RiskSummaryCards = memo(function RiskSummaryCards({
  totalRisks,
  criticalRisks,
  outsideAppetite,
  overdueReviews,
}: RiskSummaryCardsProps) {
  const items: SummaryItem[] = [
    {
      id: 'total',
      value: totalRisks,
      label: 'Total Risks',
      icon: FiTrendingUp,
      bg: '#07838F1A',
      text: '#359A9B',
    },
    {
      id: 'critical',
      value: criticalRisks,
      label: 'Critical Risks',
      icon: FiAlertCircle,
      bg: '#FFE9E9',
      text: '#BF1313',
    },
    {
      id: 'outside',
      value: outsideAppetite,
      label: 'Outside Appetite',
      icon: FiX,
      bg: '#FFF8E7',
      text: '#E69F00',
    },
    {
      id: 'overdue',
      value: overdueReviews,
      label: 'Overdue Reviews',
      icon: FiClock,
      bg: '#E6F7EA',
      text: '#1CB042',
    },
  ];

  return (
    <div className="grid gap-3 md:grid-cols-4">
      {items.map((item) => (
        <Card
          key={item.id}
          className="h-20 rounded-md border shadow-sm"
          style={{
            backgroundColor: item.bg,
            borderColor: item.text,
          }}
        >
          <CardContent className="flex h-full items-center justify-between px-4 py-3 relative">
            <div className="space-y-1">
              <p className="text-xl font-semibold leading-none" style={{ color: item.text }}>
                {item.value}
              </p>
              <p className="text-xs font-medium" style={{ color: item.text }}>
                {item.label}
              </p>
            </div>
            <item.icon className="text-lg absolute right-4 top-[-5px]" style={{ color: item.text }} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
});

export default RiskSummaryCards;
