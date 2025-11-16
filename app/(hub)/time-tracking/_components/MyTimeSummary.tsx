import { Card, CardContent } from '@/components/ui/card';
import { ChartTooltip } from '@/components/ui/chart';
import { Spinner } from '@/components/ui/spinner';
import { useAlert } from '@/context/alert-context';
import { useTimeTracking } from '@/context/TimeTrackingContext';
import Requests from '@/lib/api';
import type { SummaryData } from '@/lib/types/timetracking.types';
import { BarChart3 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, XAxis, YAxis } from 'recharts';

function MyTimeSummary() {
  const { addAlert } = useAlert();
  const { refreshTrigger } = useTimeTracking();
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState<SummaryData | null>(null);

  useEffect(() => {
    const getAllLogs = async () => {
      setIsLoading(true);
      try {
        const res = await Requests.TimeTracking.getMyTimeSummary();
        setSummary(res);
      } catch (error) {
        addAlert({
          title: 'Failed load data!',
          type: 'error',
          duration: 5000,
        });
      } finally {
        setIsLoading(false);
      }
    };

    getAllLogs();
  }, [refreshTrigger]);

  if (isLoading) {
    return (
      <div className="mt-5 text-primary flex items-center justify-center border border-border rounded-md bg-bg-light h-64">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (!summary) {
    return null;
  }

  // Aggregate hours by engagement name
  const aggregatedData = summary.top_logs_this_month.reduce(
    (acc, log) => {
      const engagement = log.engagement;
      const hours = Number(log.hours);

      if (acc[engagement]) {
        acc[engagement] += hours;
      } else {
        acc[engagement] = hours;
      }
      return acc;
    },
    {} as Record<string, number>,
  );

  const chartData = Object.entries(aggregatedData)
    .map(([name, hours]) => ({
      name,
      hours: Number(hours.toFixed(1)),
    }))
    .sort((a, b) => b.hours - a.hours);

  const hasChartData = chartData.length > 0;

  const formatHours = (value: number | string): string => {
    const num = typeof value === 'string' ? parseFloat(value) : value;
    return isNaN(num) ? '0.00' : num.toFixed(2);
  };

  return (
    <div className="mt-5 bg-bg-light rounded-md p-5 border border-border">
      <h3 className="text-xl text-primary font-bold">My Time Summary</h3>

      <div className="mt-5">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="text-center text-text-muted">
            <p>Total Hours This Week</p>
            {/* <p className="font-medium">{summary.total_hours_week}</p> */}
            <p className="font-medium">{formatHours(summary.total_hours_week)}</p>
          </div>

          <div className="text-center text-text-muted">
            <p>Total Hours This Month</p>
            {/* <p className="font-medium">{summary.total_hours_month}</p> */}
            <p className="font-medium">{formatHours(summary.total_hours_month)}</p>
          </div>

          <div className="text-center text-text-muted">
            <p>Pending Approvals</p>
            <p className="font-medium">{summary.pending_approvals}</p>
          </div>

          <div className="text-center text-text-muted">
            <p>Approved</p>
            <p className="font-medium">{summary.approved_approvals}</p>
          </div>
        </div>

        {/* Chart or Empty State */}
        <Card className="border-0 shadow-none p-0 bg-transparent">
          <CardContent className="p-0">
            {hasChartData ? (
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    dataKey="name"
                    angle={-20}
                    textAnchor="end"
                    tickFormatter={(value: string) =>
                      value.length > 15 ? `${value.slice(0, 20)}...` : value
                    }
                    interval={0}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    domain={[0, 50]}
                    ticks={[0, 10, 20, 30, 40, 50]}
                    label={{ value: 'Hours', angle: -90, position: 'insideLeft' }}
                  />
                  {/* <Tooltip/> */}
                  <ChartTooltip cursor={false} labelClassName="text-black" />
                  <Bar dataKey="hours" radius={[8, 8, 0, 0]} className="hover:bg-transparent">
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#59ACAD' : '#59ACAD'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex flex-col items-center justify-center h-[400px] text-center px-4">
                <BarChart3 className="w-24 h-24 text-text-muted mb-4" />
                <h4 className="text-lg font-medium text-text-muted mb-2">No Time Logs Yet</h4>
                <p className="text-sm text-text-muted max-w-md">
                  Start tracking your time to see your engagement breakdown here. Your top
                  engagements for the month will appear in this chart.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default MyTimeSummary;
