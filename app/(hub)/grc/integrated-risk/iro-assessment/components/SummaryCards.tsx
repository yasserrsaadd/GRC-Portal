'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import Requests from '@/lib/api';
import type { ComponentType, SVGProps } from 'react';
import { memo, useEffect, useState } from 'react';
import { FiAlertCircle, FiClock, FiTrendingDown, FiTrendingUp, FiX } from 'react-icons/fi';
import { LuTrendingUpDown } from 'react-icons/lu';

interface RiskSummaryCardsProps {
  totalRisks: number;
  totalCriticalRisks: number;
  totalHighRisks: number;
  totalMediumRisks: number;
  totalLowRisks: number;
}

type SummaryItemId = 'total' | 'critical' | 'medium' | 'high' | 'low';

interface SummaryItem {
  id: SummaryItemId;
  value: number;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  bg: string;
  text: string;
}

const RiskSummaryCards = memo(function RiskSummaryCards() {
  const [riskDashboard, setRiskDashboard] = useState<RiskSummaryCardsProps>();
  const [loading, setLoading] = useState<boolean>(true);

  const getDashboardData = async () => {
    setLoading(true);
    try {
      const res = await Requests.S3.getRiskDashboard();
      setRiskDashboard(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getDashboardData();
  }, []);
  const items: SummaryItem[] = [
    {
      id: 'total',
      value: riskDashboard?.totalRisks || 0,
      label: 'Total Risks',
      icon: LuTrendingUpDown,
      bg: '#07838F1A',
      text: '#359A9B',
    },
    {
      id: 'critical',
      value: riskDashboard?.totalCriticalRisks || 0,
      label: 'Critical Risks',
      icon: FiX,
      bg: '#FFE9E9',
      text: '#BF1313',
    },
    {
      id: 'medium',
      value: riskDashboard?.totalMediumRisks || 0,
      label: 'Medium Risks',
      icon: FiAlertCircle,
      bg: '#FFF8E7',
      text: '#E69F00',
    },
    {
      id: 'high',
      value: riskDashboard?.totalHighRisks || 0,
      label: 'High Risks',
      icon: FiTrendingUp,
      bg: '#007AFF26',
      text: '#007AFF',
    },
    {
      id: 'low',
      value: riskDashboard?.totalLowRisks || 0,
      label: 'Low Risks',
      icon: FiTrendingDown,
      bg: '#E6F7EA',
      text: '#1CB042',
    },
  ];

  return (
    <div className="grid gap-3 md:grid-cols-5">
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
              <p className="text-2xl font-semibold leading-none" style={{ color: item.text }}>
                {loading ? <Spinner /> : item.value}
              </p>
              <p className="text-xs font-medium" style={{ color: item.text }}>
                {item.label}
              </p>
            </div>
            <item.icon
              className="text-lg absolute right-4 top-[-5px]"
              style={{ color: item.text }}
            />
          </CardContent>
        </Card>
      ))}
    </div>
  );
});

export default RiskSummaryCards;
