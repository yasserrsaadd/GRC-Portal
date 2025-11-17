'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface StatCard {
  title: string;
  value: string;
  subtitle: string;
  progress: number | null;
  color: 'blue' | 'green' | 'pink' | 'orange';
  note: string | null;
}

interface KPI {
  title: string;
  current: number;
  target: number;
  color: string;
  status: 'On Track' | 'Behind' | 'At Risk';
}

interface Risk {
  risk: string;
  impact: string;
  mitigation: string;
}

export default function Overview() {
  const stats: StatCard[] = [
    {
      title: 'Overall Progress',
      value: '75%',
      subtitle: 'Tasks Completed',
      progress: 75,
      color: 'blue',
      note: null
    },
    {
      title: 'Tasks Completed',
      value: '18/24',
      subtitle: '1 overdue',
      progress: 75,
      color: 'green',
      note: '1 overdue'
    },
    {
      title: 'Budget Used',
      value: '€180,000',
      subtitle: 'of €250,000',
      progress: 72,
      color: 'pink',
      note: null
    },
    {
      title: 'Target Date',
      value: '2025-12-31',
      subtitle: '142 days remaining',
      progress: null,
      color: 'orange',
      note: null
    }
  ];

  const kpis: KPI[] = [
    {
      title: 'System Uptime',
      current: 99.2,
      target: 99.5,
      color: 'blue',
      status: 'On Track'
    },
    {
      title: 'User Adoption',
      current: 75,
      target: 80,
      color: 'blue',
      status: 'Behind'
    },
    {
      title: 'Training Completion',
      current: 85,
      target: 100,
      color: 'blue',
      status: 'At Risk'
    }
  ];

  const risks: Risk[] = [
    {
      risk: 'Budget Overrun Risk',
      impact: 'Medium Impact',
      mitigation: 'Monitored'
    },
    {
      risk: 'Timeline Delay',
      impact: 'Low Impact',
      mitigation: 'Mitigated'
    }
  ];

  const getColorClasses = (color: StatCard['color']) => {
    const colorMap = {
      blue: {
        bg: 'bg-blue-50 dark:bg-[#00474F14] border-blue-300',
        text: 'text-blue-500'
      },
      green: {
        bg: 'bg-green-50 dark:bg-[#0A3D0B14] border-green-300',
        text: 'text-green-500'
      },
      pink: {
        bg: 'bg-pink-50 dark:bg-[#4B112E14] border-pink-300',
        text: 'text-pink-500'
      },
      orange: {
        bg: 'bg-orange-50 dark:bg-[#4B2B0E14] border-orange-300',
        text: 'text-orange-500'
      }
    };
    return colorMap[color];
  };

  const getStatusBadgeClasses = (status: KPI['status']) => {
    if (status === 'On Track') {
      return 'bg-green-100 text-green-800 hover:bg-green-100';
    }
    if (status === 'Behind') {
      return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
    }
    return 'bg-red-100 text-red-800 hover:bg-red-100';
  };

  return (
    <div className="p-4 overflow-hidden overflow-y-auto h-full">
      {/* Statistic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => {
          const colors = getColorClasses(stat.color);
          return (
            <Card key={index} className={colors.bg}>
              <CardContent className="p-4">
                <div className="flex justify-between items-end">
                  <div>
                    <p className={`font-bold text-3xl ${colors.text}`}>{stat.value}</p>
                    <p className="text-muted-foreground">{stat.title}</p>
                  </div>
                  {stat.progress !== null && (
                    <Progress value={stat.progress} className="w-20 h-2" />
                  )}
                </div>
                {stat.note && (
                  <p className={`text-sm mt-1 ${colors.text}`}>{stat.note}</p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Initiative Description */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-2">Initiative Description</h2>
        <Card className="bg-blue-50 dark:bg-[#00474F14] border-blue-300">
          <CardContent className="p-4">
            <p className="text-muted-foreground">
              Comprehensive digital transformation initiative aimed at modernizing our core systems,
              improving operational efficiency, and enhancing service delivery capabilities. This initiative
              includes system upgrades, staff training, and process optimization to achieve strategic objectives.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Key Performance Indicators */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Key Performance Indicators</h2>
        {kpis.map((kpi, index) => (
          <Card key={index} className="mb-4">
            <CardContent className="p-4">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between w-full">
                  <h3 className="font-medium">{kpi.title}</h3>
                  <Badge
                    variant={kpi.status === 'On Track' ? 'default' : kpi.status === 'Behind' ? 'secondary' : 'destructive'}
                    className={getStatusBadgeClasses(kpi.status)}
                  >
                    {kpi.status}
                  </Badge>
                </div>
                <div className="flex items-center w-full justify-between">
                  <span className="text-sm text-muted-foreground mr-2">Current: {kpi.current}%</span>
                  <span className="text-sm text-muted-foreground">Target: {kpi.target}%</span>
                </div>
              </div>
              <Progress value={kpi.current} className="mt-2 h-2" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Risk Assessment */}
      <div>
        <h2 className="text-xl font-bold mb-4">Risk Assessment</h2>
        <div className="flex flex-col">
          {risks.map((risk, index) => (
            <Card key={index} className="mb-4">
              <CardContent className="p-4 flex justify-between items-center">
                <h3 className="font-medium">{risk.risk}</h3>
                <div className="flex space-x-2">
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                    {risk.impact}
                  </Badge>
                  <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100">
                    {risk.mitigation}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
