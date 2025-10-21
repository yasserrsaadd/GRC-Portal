import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const Utilization = () => {
  // Data for Utilization by Team Member
 const utilizationData = [
    { name: 'Yogi Bear', value: 95 },
    { name: 'ThomasHardy', value: 28 },
    { name: 'LordTennyson', value: 68 },
    { name: 'Harry Potter', value: 50 },
    { name: 'Enid Blyton', value: 18 },
    { name: 'Chris Hoy', value: 85 },
    { name: 'Boo Boo', value: 38 },
  ];

  // Data for Coverage
  const coverageData = [
    { name: 'Process A', badge: '2', color: '#359A9B' },
    { name: 'Process CDE', badge: '2', color: '#578ECB' },
    { name: 'Process JK', badge: '2', color: '#7BA877' },
    { name: 'Process FOR', badge: '1', color: '#C9844D' },
    { name: 'Process TUV', badge: '3', color: '#B87C7C' },
  ];

  // Data for Top 5 Risks
  const risksData = [
    { id: 1, title: 'Cybersecurity Vulnerabilities', subtitle: 'IT Security', score: 20, trend: 'up', color: '#BF1313' },
    { id: 2, title: 'Regulatory Compliance - GDPR', subtitle: 'Legal', score: 18, trend: 'neutral', color: '#BF1313' },
    { id: 3, title: 'Third-Party Vendor Risk', subtitle: 'Procurement', score: 12, trend: 'down', color: '#7BA877' },
    { id: 4, title: 'Financial Fraud Risk', subtitle: 'Finance', score: 10, trend: 'down', color: '#7BA877' },
    { id: 5, title: 'Business Continuity', subtitle: 'Operations', score: 9, trend: 'neutral', color: '#C9844D' },
  ];

  // Data for Trends in Audit Results
   const trendsData = [
    { quarter: 'Q1', value: 45 },
    { quarter: 'Q2', value: 48 },
    { quarter: 'Q3', value: 50 },
    { quarter: 'Q4', value: 75 },
  ];
  // Data for Recommendations by Status
 const recommendationsData = [
    { name: 'Draft', value: 3, color: '#578ECB' },
    { name: 'In Dispute', value: 6, color: '#C9844D' },
    { name: 'Agreed with Management', value: 11, color: '#7BA877' },
    { name: 'Risk Accepted', value: 1, color: '#B87C7C' },
  ];
  return ( 
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* First Row */}
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-7xl mx-auto w-full px-4">
  {/* Utilization By Team Member */}
  <Card className="bg-white shadow-sm border border-gray-200 w-full">
    <CardHeader className="pb-4">
      <CardTitle className="text-xl font-bold text-gray-900">
        Utilization By Team Member
      </CardTitle>
    </CardHeader>
    <CardContent className="pt-2">
      <ResponsiveContainer width="100%" height={350}>
        <BarChart 
          data={utilizationData} 
          layout="vertical"
          margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
        >
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="#f3f4f6"
            horizontal={false}
            vertical={true}
          />
          <XAxis 
            type="number" 
            domain={[0, 100]}
            ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
            tick={{ fontSize: 10, fill: '#6b7280' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={{ stroke: '#e5e7eb' }}
          />
          <YAxis 
            type="category" 
            dataKey="name" 
            width={90}
            tick={{ fontSize: 11, fill: '#374151' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={false}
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
          <Bar 
            dataKey="value" 
            fill="#359A9B" 
            radius={[0, 4, 4, 0]}
            barSize={20}
          />
        </BarChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>

  {/* Coverage */}
  <Card className="bg-white shadow-sm border border-gray-200 w-full">
    <CardHeader>
      <CardTitle className="text-xl font-bold text-gray-900">Coverage</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-3">
        {coverageData.map((item, index) => (
          <div key={index} className="flex justify-between items-center py-2">
            <span className="text-sm font-medium">{item.name}</span>
            <div 
              className="w-8 h-8 rounded flex items-center justify-center text-white text-sm font-bold"
              style={{ backgroundColor: item.color }}
            >
              {item.badge}
            </div>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
</div>


        {/* Second Row */}
        <div className=" grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top 5 Risks */}
          <Card className="bg-white  shadow-sm border border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Top 5 Risks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 ">
                {risksData.map((risk) => (
                  <div key={risk.id} className="flex items-center justify-between p-3 bg-white  rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-[#E6E6E6] flex items-center justify-center font-bold text-gray-700">
                        {risk.id}
                      </div>
                      <div>
                        <div className="font-medium text-sm">{risk.title}</div>
                        <div className="text-xs text-gray-500">{risk.subtitle}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {risk.trend === 'up' && (
                        <svg className="w-4 h-4 text-[#BF1313]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      )}
                      {risk.trend === 'down' && (
                        <svg className="w-4 h-4 text-[#7BA877] " fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                        </svg>
                      )}
                      {risk.trend === 'neutral' && (
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
                        </svg>
                      )}
                      <div
                        className="px-3 py-1 rounded text-white text-sm font-bold"
                        style={{ backgroundColor: risk.color }}
                      >
                        {risk.score}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Trends in Audit Results */}
         
           <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-bold text-gray-900">
              Trends In Audit Results
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart 
                data={trendsData}
                margin={{ top: 5, right: 20, left: -20, bottom: 5 }}
              >
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  stroke="#e5e7eb"
                  vertical={true}
                  horizontal={true}
                />
                <XAxis 
                  dataKey="quarter"
                  tick={{ fontSize: 11, fill: '#374151' }}
                  axisLine={{ stroke: '#e5e7eb' }}
                  tickLine={false}
                  padding={{ left: 10, right: 10 }}
                />
                <YAxis 
                  domain={[0, 100]}
                  ticks={[0, 50, 100]}
                  tick={{ fontSize: 11, fill: '#374151' }}
                  axisLine={{ stroke: '#e5e7eb' }}
                  tickLine={false}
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
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#5ba8a0" 
                  strokeWidth={2} 
                  dot={{ r: 4, fill: '#5ba8a0', strokeWidth: 0 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
          <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-bold text-gray-900">
              Recommendations By Status
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="flex items-center justify-between gap-8">
              <div style={{ width: '180px', height: '180px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={recommendationsData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={0}
                      dataKey="value"
                      startAngle={90}
                      endAngle={450}
                    >
                      {recommendationsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3 flex-1">
                {recommendationsData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div 
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-xs text-gray-700">
                      {item.name}: {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        </div>
      
       
      </div>
    </div>
  );
};

export default Utilization;