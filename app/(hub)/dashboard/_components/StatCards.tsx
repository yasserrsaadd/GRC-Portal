'use client';

import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';

export default function TaskStatusBreakdown() {
  const data = [
    { name: 'Past Due', value: 11, color: 'var(--danger)' },
    { name: 'Upcoming', value: 5, color: 'var(--info)' },
    { name: 'Incomplete', value: 15, color: 'var(--text-subtle)' },
    { name: 'Finished', value: 9, color: 'var(--success)' },
  ];

  const totalTasks = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-card rounded-lg border border-border p-8 shadow-sm">
      <h2 className="text-xl font-bold text-text mb-8">Task Status Breakdown</h2>
      
      <div className="flex flex-col items-center justify-center mb-8 relative">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={0}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute text-center">
          <p className="text-5xl font-bold text-text">{totalTasks}</p>
          <p className="text-sm text-text-muted mt-1">Total Tasks</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
            <span className="text-sm text-text">{item.name} ({item.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
}