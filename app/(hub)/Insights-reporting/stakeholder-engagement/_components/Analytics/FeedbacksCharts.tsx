'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    type ChartConfig,
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';

const chartData = [
  { month: 'January', environmental: 15, social: 9, governance: 7 },
  { month: 'February', environmental: 28, social: 18, governance: 12 },
  { month: 'March', environmental: 20, social: 14, governance: 10 },
  { month: 'April', environmental: 8, social: 16, governance: 9 },
  { month: 'May', environmental: 22, social: 11, governance: 13 },
  { month: 'June', environmental: 19, social: 15, governance: 11 },
];

const chartConfig = {
  environmental: {
    label: 'Environmental',
    color: 'var(--chart-1)',
  },
  social: {
    label: 'Social',
    color: 'var(--chart-2)',
  },
  governance: {
    label: 'Governance',
    color: 'var(--chart-3)',
  },
} satisfies ChartConfig;

function FeedbacksCharts() {
  return (
    <div className="bg-white dark:bg-bg-2 rounded-md shadow-md">
      <Card className="border-0 shadow-none h-[400px]">
        <CardHeader>
          <CardTitle>Feedback by Month</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dashed" />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="environmental" fill="var(--color-environmental)" radius={4} />
              <Bar dataKey="social" fill="var(--color-social)" radius={4} />
              <Bar dataKey="governance" fill="var(--color-governance)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}

export default FeedbacksCharts;
