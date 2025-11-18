'use client';

import { CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type ChartConfig, ChartContainer, ChartTooltip } from '@/components/ui/chart';
import { Progress } from '@/components/ui/progress';

interface CompletionRateProps {
  analytics: any;
}

function CompletionRate({ analytics }: CompletionRateProps) {
  const { completionStats } = analytics || {};
  const averageCompletion = completionStats?.averageCompletion || 0;

  // Prepare data for the line chart
  const completionData =
    completionStats?.completionDistribution?.map((item: any, index: number) => ({
      respondent: `Response #${index + 1}`,
      completion: item.percentage || 0,
    })) || [];

  const chartConfig: ChartConfig = {
    completion: {
      label: 'Completion %',
      color: 'var(--info)',
    },
  };

  // Custom tooltip content
  const CustomTooltipContent = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="border rounded-md p-2 shadow-sm">
          <p className="text-sm font-medium">{label}</p>
          <p className="text-sm font-semibold text-info">{payload[0].value}% completed</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="mt-8 border border-subtle rounded-md bg-background overflow-hidden shadow-sm">
      <div className=" p-4">
        <div className="flex justify-between items-center pb-2">
          <span className="text-xs font-medium uppercase text-muted-foreground">
            Completion Rate
          </span>
          <Badge
            variant={averageCompletion >= 80 ? 'default' : 'secondary'}
            className={`text-xs text-bg-1 ${averageCompletion >= 80 ? 'bg-success' : 'bg-info'}`}
          >
            {averageCompletion}%
          </Badge>
        </div>
        <Progress
          value={averageCompletion}
          className="w-full h-3 bg-bg-4 [&_[data-slot=progress-indicator]]:bg-success"
        />
        <p className="mt-4 text-muted">Average completion across all responses</p>
      </div>

      <div className="mt-8">
        <Card className="border-0 rounded-none bg-background">
          <CardHeader>
            <CardTitle>Completion by Respondent</CardTitle>
            <CardDescription className="text-muted">
              Percentage completed per response
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={completionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-muted)" vertical={false} />
                  <XAxis
                    dataKey="respondent"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    fontSize={12}
                  />
                  <YAxis
                    domain={[0, 100]}
                    ticks={[0, 25, 50, 75, 100]}
                    tickFormatter={(value) => `${value}%`}
                    tickLine={false}
                    axisLine={false}
                    fontSize={12}
                  />
                  <ChartTooltip
                    cursor={{ strokeDasharray: '3 3', stroke: 'var(--border-muted)' }}
                    content={<CustomTooltipContent />}
                  />
                  <Line
                    type="monotone"
                    dataKey="completion"
                    stroke="var(--color-completion)"
                    strokeWidth={2}
                    dot={{ fill: 'var(--color-completion)', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default CompletionRate;
