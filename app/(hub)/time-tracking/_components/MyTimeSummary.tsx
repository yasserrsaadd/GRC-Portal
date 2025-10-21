import { Card, CardContent } from '@/components/ui/card';
import Requests from '@/lib/api';
import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface TopLog {
  engagement: string;
  hours: number;
  id: number;
}

interface SummaryData {
  approved_approvals: number;
  declined_approvals: number;
  pending_approvals: number;
  top_logs_this_month: TopLog[];
  total_hours_month: number;
  total_hours_week: number;
}

function MyTimeSummary() {
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState<SummaryData | null>(null);

  useEffect(() => {
    const getAllLogs = async () => {
      setIsLoading(true);
      try {
        const res = await Requests.TimeTracking.getMyTimeSummary();
        console.log(res);
        setSummary(res);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    getAllLogs();
  }, []);

  if (isLoading) {
    return (
      <div className="mt-5 bg-bg-lighter rounded-md p-5">
        <h3 className="text-xl text-primary font-bold">My Time Summary</h3>
        <div className="mt-5 text-center py-10">Loading...</div>
      </div>
    );
  }

  if (!summary) {
    return null;
  }

  // Prepare chart data
  const chartData = summary.top_logs_this_month.map((log) => ({
    name: log.engagement,
    hours: log.hours,
  }));

  return (
    <div className="mt-5 bg-bg-light rounded-md p-5">
      <h3 className="text-xl text-primary font-bold">My Time Summary</h3>

      <div className="mt-5">
        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <p className='text-text-muted'>Total Hours This Week</p>
            <p className="font-medium">{summary.total_hours_week}</p>
          </div>

          <div className="text-center">
            <p className='text-text-muted'>Total Hours This Month</p>
            <p className="font-medium">{summary.total_hours_month}</p>
          </div>

          <div className="text-center">
            <p className='text-text-muted'>Pending Approvals</p>
            <p className="font-medium">{summary.pending_approvals}</p>
          </div>

          <div className="text-center">
            <p className='text-text-muted'>Approved</p>
            <p className="font-medium">{summary.approved_approvals}</p>
          </div>
        </div>

        {/* Chart */}
        <Card className="border-0 shadow-none p-0">
          <CardContent className="p-0">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="name"
                  angle={0}
                  textAnchor="middle"
                  // height={100}
                  interval={0}
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  domain={[0, 50]}
                  ticks={[0, 10, 20, 30, 40, 50]}
                  label={{ value: 'Hours', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip />
                <Bar dataKey="hours" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#59ACAD' : '#F2F9F8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default MyTimeSummary;
