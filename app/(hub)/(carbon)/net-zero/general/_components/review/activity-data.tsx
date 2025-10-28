'use client';

import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';

interface ActivityDataProps {
  AD_Scores?: {
    source_physical?: number;
    source_service?: number;
    location?: number;
    age?: number;
    technology?: number;
    completeness?: number;
  };
}

const CATEGORY_COLORS = {
  'Source (Physical)': '#FF6007',
  'Source (Service)': '#298BED',
  Location: '#07838F',
  Age: '#9160C1',
  Technology: '#FFAB07',
  Completeness: '#00C0A9',
} as const;

export default function ActivityData({ AD_Scores }: ActivityDataProps) {
  const { t } = useTranslation();

  const radarData = useMemo(
    () => [
      { category: 'Source (Physical)', value: AD_Scores?.source_physical || 0 },
      { category: 'Source (Service)', value: AD_Scores?.source_service || 0 },
      { category: 'Location', value: AD_Scores?.location || 0 },
      { category: 'Age', value: AD_Scores?.age || 0 },
      { category: 'Technology', value: AD_Scores?.technology || 0 },
      { category: 'Completeness', value: AD_Scores?.completeness || 0 },
    ],
    [AD_Scores],
  );

  const lineData = useMemo(
    () => [
      { name: 'Source (Physical)', value: AD_Scores?.source_physical || 0 },
      { name: 'Source (Service)', value: AD_Scores?.source_service || 0 },
      { name: 'Location', value: AD_Scores?.location || 0 },
      { name: 'Age', value: AD_Scores?.age || 0 },
      { name: 'Technology', value: AD_Scores?.technology || 0 },
      { name: 'Completeness', value: AD_Scores?.completeness || 0 },
    ],
    [AD_Scores],
  );

  const chartConfig = {
    value: {
      label: 'Score',
      color: 'hsl(var(--chart-1))',
    },
  };

  const CustomXAxisTick = (props: any) => {
    const { x, y, payload } = props;
    const color = CATEGORY_COLORS[payload.value as keyof typeof CATEGORY_COLORS] || '#000';

    return (
      <text x={x} y={y + 15} fill={color} className="text-xs font-medium" textAnchor="middle">
        {payload.value}
      </text>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <Card className="lg:col-span-1">
        <CardContent className="p-3 sm:p-4">
          <ChartContainer config={chartConfig} className="h-[250px] sm:h-[280px] w-full">
            <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="75%">
              <PolarGrid stroke="#e5e7eb" strokeWidth={1} />
              <PolarAngleAxis 
                dataKey="category" 
                tick={{ fill: '#6b7280', fontSize: 10 }}
                className="text-[10px] sm:text-xs"
              />
              <PolarRadiusAxis tick={false} axisLine={false} />
              <Radar
                dataKey="value"
                stroke="#00C0A9"
                fill="#00C0A9"
                fillOpacity={0.4}
                strokeWidth={1.5}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={(label) => `${label}`}
                    formatter={(value) => [`${value}`, 'Score']}
                  />
                }
              />
            </RadarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="lg:col-span-2">
        <Card className="h-full">
          <CardContent className="p-3 sm:p-4 h-full">
            <ChartContainer config={chartConfig} className="h-[250px] sm:h-[280px] w-full">
              <LineChart 
                data={lineData} 
                margin={{ 
                  top: 20, 
                  right: 10, 
                  bottom: 60, 
                  left: 5 
                }}
              >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e5e7eb"
                      vertical={false}
                      horizontal={true}
                    />
                    <XAxis
                      dataKey="name"
                      tick={<CustomXAxisTick />}
                      height={80}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      stroke="#e5e7eb"
                      tick={{ fill: '#9ca3af', fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                      domain={[0, 'auto']}
                    />
                    <Line
                      type="monotoneX"
                      dataKey="value"
                      stroke="#00C0A9"
                      strokeWidth={2.5}
                      dot={false}
                      activeDot={{
                        r: 6,
                        fill: '#00C0A9',
                        stroke: '#fff',
                        strokeWidth: 2,
                      }}
                      animationDuration={1000}
                      strokeLinecap="round"
                    />
                    <ChartTooltip
                      content={
                        <ChartTooltipContent
                          labelFormatter={(label) => `${label}`}
                          formatter={(value) => [`${value}`, 'Score']}
                        />
                      }
                    />
                  </LineChart>
                </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
