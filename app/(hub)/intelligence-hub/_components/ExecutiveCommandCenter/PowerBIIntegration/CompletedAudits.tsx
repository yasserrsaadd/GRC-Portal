import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

const CompletedAudits = () => {

  const completedAuditsData = [
    { month: 'Jan', Planned: 28, Actual: 30 },
    { month: 'Feb', Planned: 30, Actual: 32 },
    { month: 'Mar', Planned: 32, Actual: 35 },
    { month: 'Apr', Planned: 35, Actual: 38 },
    { month: 'May', Planned: 38, Actual: 40 },
    { month: 'Jun', Planned: 40, Actual: 42 },
    { month: 'Jul', Planned: 42, Actual: 44 },
    { month: 'Aug', Planned: 44, Actual: 46 },
    { month: 'Sep', Planned: 45, Actual: 47 },
    { month: 'Oct', Planned: 46, Actual: 48 },
  ];

   const deptUtilisationData = [
    { dept: 'HR', Planned: 0, Actual: 0 },
    { dept: 'IT', Planned: 0, Actual: 0 },
    { dept: 'Operations', Planned: 0, Actual: 0 },
    { dept: 'Finance', Planned: 0, Actual: 0 },
  ];

  const progressData = [
    { name: 'Planned audits (18)', value: 18, color: '#359A9B' },
    { name: 'Unplanned audits (6)', value: 6, color: '#C9844D' },
    { name: 'Audits underwa (10)', value: 10, color: '#7BA877' },
    { name: 'Audits not start (14)', value: 14, color: '#B87C7C' },
     { name: 'Audits completed (3)', value: 3, color: '#578ECB' },
  ];



  return (

<div className="min-h-screen p-6">
  <div className="max-w-7xl mx-auto space-y-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
      
     
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold text-gray-900">
            Completed Audits
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={completedAuditsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 11, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis 
                tick={{ fontSize: 11, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
                domain={[0, 50]}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontSize: '11px'
                }}
              />
              <Legend 
                wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
                iconType="line"
              />
              <Line 
                type="monotone" 
                dataKey="Planned" 
                stroke="#C9844D" 
                strokeWidth={2}
                dot={{ fill: '#C9844D', r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line 
                type="monotone" 
                dataKey="Actual" 
                stroke="#7BA877" 
                strokeWidth={2}
                dot={{ fill: '#7BA877', r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

  
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold text-gray-900">
            Dept. Utilization
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={deptUtilisationData}
              layout="vertical"
              margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="#f3f4f6" 
                horizontal={true}
                vertical={true}
              />
              <XAxis
                type="number"
                tick={{ fontSize: 10, fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
                tickLine={{ stroke: '#e5e7eb' }}
                domain={[0, 0.75]}
                ticks={[0, 0.25, 0.5, 0.75]}
              />
              <YAxis
                type="category"
                dataKey="dept"
                tick={{ fontSize: 11, fill: '#374151' }}
                axisLine={{ stroke: '#e5e7eb' }}
                tickLine={false}
                width={70}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontSize: '11px',
                  padding: '8px'
                }}
              />
              <Legend
                wrapperStyle={{ 
                  fontSize: '11px', 
                  paddingTop: '12px',
                  display: 'flex',
                  justifyContent: 'center'
                }}
                iconType="circle"
                iconSize={8}
              />
              <Bar
                dataKey="Planned"
                fill="#525252"
                radius={[0, 3, 3, 0]}
                barSize={8}
              />
              <Bar
                dataKey="Actual"
                fill="#525252"
                radius={[0, 3, 3, 0]}
                barSize={8}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

     
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold text-gray-900">
            Progress Year-To-Date
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <div className="flex justify-center mb-6">
            <div style={{ width: '200px', height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={progressData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={0}
                    dataKey="value"
                    startAngle={90}
                    endAngle={450}
                  >
                    {progressData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            {progressData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-gray-700">{item.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

    
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold text-gray-900">
            Controls Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <div className="space-y-4">
            <div className="bg-[#07838F1A] border border-emerald-200 rounded-lg p-4">
              <p className="text-sm font-medium text-[#010D0E]">
                Controls tested
              </p>
              <p className="text-2xl font-bold text-[#359A9B] mt-1">1024</p>
            </div>
            <div className="bg-[#07838F1A] border border-sky-200 rounded-lg p-4">
              <p className="text-sm font-medium text-[#010D0E]">
                Operating effectively
              </p>
              <p className="text-2xl font-bold text-[#359A9B] mt-1">9</p>
            </div>
          </div>
        </CardContent>
      </Card>

    </div>

  </div>
</div>
  );
};

export default CompletedAudits;