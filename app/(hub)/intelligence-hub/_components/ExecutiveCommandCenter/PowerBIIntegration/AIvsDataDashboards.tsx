
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const AIvsDataDashboards = () => {
  // Data for Audit Performance
  const auditPerformanceData = [
    { name: 'Branch Capital Operations', budgeted: 3, actual: 1, planned: 0.5 },
    { name: 'Branch Network Expansion', budgeted: 2, actual: 0.5, planned: 2.3 },
    { name: 'Capital Structures', budgeted: 0.3, actual: 0.5, planned: 2.8 },
    { name: 'Branch HR Compliance', budgeted: 3.7, actual: 3.7, planned: 3.2 },
    { name: 'Branch IT Security', budgeted: 0.3, actual: 3, planned: 4.3 },
    { name: 'Branch Risk Management', budgeted: 4.5, actual: 1.2, planned: 1.2 },
    { name: 'Finance Dept Controls', budgeted: 3.2, actual: 1.6, planned: 4.1 },
    { name: 'Mixed Assets in Office', budgeted: 4, actual: 4, planned: 2 },
  ];

  return (
    <div className="min-h-screen  p-6">
      <div className=" max-w-7xl mx-auto">
        <Card className="shadow-sm border border-gray-200 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Audit Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={auditPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  angle={-45}
                  textAnchor="end"
                  height={120}
                  tick={{ fontSize: 11 }}
                  interval={0}
                />
                <YAxis domain={[0, 5]} ticks={[0, 1, 2, 3, 4, 5]} />
                <Tooltip />
                <Bar dataKey="budgeted" fill="#359A9B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" fill="#7BA877" radius={[4, 4, 0, 0]} />
                <Bar dataKey="planned" fill="#C9844D" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#359A9B]"></div>
                <span className="text-sm text-gray-600">Budgeted</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#7BA877]"></div>
                <span className="text-sm text-gray-600">Actual</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#C9844D]"></div>
                <span className="text-sm text-gray-600">Planned</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AIvsDataDashboards;