'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface Task {
  id: string;
  title: string;
  category: string;
  dueDate: string;
  progress: number;
  status?: string;
}

export default function MyTasksTab() {
  const [filter, setFilter] = useState('All Tasks');

  const tasks: Task[] = [
    {
      id: '1',
      title: 'Audit Document Request',
      category: 'Carbon',
      dueDate: '3 tasks past due - Aug 2023',
      progress: 30,
      status: 'Past Due',
    },
    {
      id: '2',
      title: 'Renewable Energy Consumption Report',
      category: 'GRC',
      dueDate: 'Oct 2024',
      progress: 45,
      status: 'In Progress',
    },
    {
      id: '3',
      title: 'Data Engine Update',
      category: 'Data Engine',
      dueDate: 'Jan 2025',
      progress: 60,
      status: 'Upcoming',
    },
    {
      id: '4',
      title: 'ESG Compliance Review',
      category: 'GRC',
      dueDate: 'Dec 2024',
      progress: 75,
      status: 'In Progress',
    },
  ];

  return (
    <div className="bg-bg-light p-6 rounded-lg border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text">My Tasks</h3>
        <div className="relative">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="appearance-none bg-bg-light border border-border rounded-md px-4 py-2 pr-8 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option>All Tasks</option>
            <option>Past Due</option>
            <option>Upcoming</option>
            <option>In Progress</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
        </div>
      </div>

      <div className="space-y-3">
        {tasks
          .filter((task) => {
            if (filter === 'All Tasks') return true;
            if (filter === 'Past Due') return task.status === 'Past Due';
            if (filter === 'Upcoming') return task.status === 'Upcoming';
            if (filter === 'In Progress') return task.status === 'In Progress';
            return true;
          })
          .map((task) => (
          <div
            key={task.id}
            className="flex items-start gap-3 p-3 rounded-md border-l-[3px] border-primary hover:bg-bg-3 transition-colors bg-white"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <h4 className="text-sm font-medium text-text">{task.title}</h4>
                <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary whitespace-nowrap">
                  {task.category}
                </span>
              </div>
              <p className="text-xs text-text-muted mb-2.5">{task.dueDate}</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-bg-3 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-500 rounded-full transition-all"
                    style={{ width: `${task.progress}%` }}
                  />
                </div>
                <span className="text-xs text-text-muted whitespace-nowrap">Progress: {task.progress}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

