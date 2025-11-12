'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface Task {
  id: string;
  title: string;
  category: string;
  dueDate: string;
  progress: number;
  priority: 'past-due' | 'upcoming' | 'future';
}

interface Comment {
  id: string;
  title: string;
  description: string;
  date: string;
  status: 'Needs Response' | 'Resolved' | 'In Progress' | 'Urgent';
}

interface TaskPriorityViewProps {
  filterType?: 'tasks' | 'comments';
}

export default function TaskPriorityView({ filterType = 'tasks' }: TaskPriorityViewProps) {
  const [filter, setFilter] = useState(filterType === 'comments' ? 'All Comments' : 'All Tasks');

  const tasks: Task[] = [
    {
      id: '1',
      title: 'Audit Document Request',
      category: 'Carbon',
      dueDate: '3 tasks past due - Aug 2023',
      progress: 30,
      priority: 'past-due',
    },
    {
      id: '2',
      title: 'Audit Document Request',
      category: 'Carbon',
      dueDate: 'Oct 2024',
      progress: 30,
      priority: 'upcoming',
    },
    {
      id: '3',
      title: 'Audit Document Request',
      category: 'GRC',
      dueDate: 'Oct 2024',
      progress: 30,
      priority: 'upcoming',
    },
    {
      id: '4',
      title: 'Audit Document Request',
      category: 'Carbon',
      dueDate: 'Jan 2025',
      progress: 30,
      priority: 'future',
    },
    {
      id: '5',
      title: 'Audit Document Request',
      category: 'Carbon',
      dueDate: 'Jan 2025',
      progress: 30,
      priority: 'future',
    },
    {
      id: '6',
      title: 'Audit Document Request',
      category: 'Carbon',
      dueDate: 'Jan 2025',
      progress: 30,
      priority: 'future',
    },
    {
      id: '7',
      title: 'Audit Document Request',
      category: 'Data Engine',
      dueDate: 'Jan 2025',
      progress: 30,
      priority: 'future',
    },
  ];

  const comments: Comment[] = [
    {
      id: '1',
      title: 'On: Renewable Energy Consumption Report',
      description: 'Deployed Workcation (2d89f0c8 in master) to production',
      date: 'Jan 2025',
      status: 'Needs Response',
    },
    {
      id: '2',
      title: 'On: Renewable Energy Consumption Report',
      description: 'Deployed Workcation (2d89f0c8 in master) to production',
      date: 'Jan 2025',
      status: 'Resolved',
    },
    {
      id: '3',
      title: 'On: Renewable Energy Consumption Report',
      description: 'Deployed Workcation (2d89f0c8 in master) to production',
      date: 'Jan 2025',
      status: 'In Progress',
    },
    {
      id: '4',
      title: 'On: Renewable Energy Consumption Report',
      description: 'Deployed Workcation (2d89f0c8 in master) to production',
      date: 'Jan 2025',
      status: 'In Progress',
    },
    {
      id: '5',
      title: 'On: Renewable Energy Consumption Report',
      description: 'Deployed Workcation (2d89f0c8 in master) to production',
      date: 'Jan 2025',
      status: 'Urgent',
    },
  ];

  const filterLabel = filterType === 'comments' ? 'All Comments' : 'All Tasks';

  const getStatusColor = (status: Comment['status']) => {
    switch (status) {
      case 'Needs Response':
        return 'bg-warning text-white rounded-md px-3 py-1.5 font-medium';
      case 'Resolved':
        return 'bg-success text-white rounded-md px-3 py-1.5 font-medium';
      case 'In Progress':
        return 'bg-info text-white rounded-md px-3 py-1.5 font-medium';
      case 'Urgent':
        return 'bg-danger text-white rounded-md px-3 py-1.5 font-medium';
      default:
        return 'bg-muted text-muted-foreground rounded-md px-3 py-1.5 font-medium';
    }
  };

  return (
    <div className="bg-bg-light p-6 rounded-lg border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text">Task Priority View</h3>
        <div className="relative">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="appearance-none bg-bg-light border border-border rounded-md px-4 py-2 pr-8 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option>{filterLabel}</option>
            {filterType === 'comments' ? (
              <>
                <option>Needs Response</option>
                <option>Resolved</option>
                <option>In Progress</option>
                <option>Urgent</option>
              </>
            ) : (
              <>
                <option>Past Due</option>
                <option>Upcoming</option>
                <option>In Progress</option>
              </>
            )}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
        </div>
      </div>

      {filterType === 'comments' ? (
        <div className="space-y-3">
          {comments
            .filter((comment) => {
              if (filter === 'All Comments') return true;
              return comment.status === filter;
            })
            .map((comment) => (
            <div
              key={comment.id}
              className="flex items-start justify-between gap-4 p-3 rounded-md border-l-[3px] border-primary hover:bg-bg-3 transition-colors bg-card"
            >
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-text mb-1">{comment.title}</h4>
                <p className="text-xs text-text-muted">{comment.description}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <p className="text-xs text-text">{comment.date}</p>
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap ${getStatusColor(comment.status)}`}
                >
                  {comment.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {tasks
            .filter((task) => {
              if (filter === 'All Tasks') return true;
              if (filter === 'Past Due') return task.priority === 'past-due';
              if (filter === 'Upcoming') return task.priority === 'upcoming';
              if (filter === 'In Progress') return task.priority === 'upcoming';
              return true;
            })
            .map((task) => {
          const getBorderColor = () => {
            switch (task.priority) {
              case 'past-due':
                return 'border-danger';
              case 'upcoming':
                return 'border-warning';
              case 'future':
                return 'border-info';
              default:
                return 'border-primary';
            }
          };

          const getDueDateColor = () => {
            if (task.priority === 'past-due') {
              return 'text-danger';
            }
            return 'text-text-muted';
          };

          return (
            <div
              key={task.id}
              className={`flex items-center justify-between gap-4 p-3 rounded-md border-l-[3px] ${getBorderColor()} hover:bg-bg-3 transition-colors bg-card`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <h4 className="text-sm font-medium text-text">{task.title}</h4>
                  <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-success-muted text-success whitespace-nowrap">
                    {task.category}
                  </span>
                </div>
                <p className={`text-xs ${getDueDateColor()}`}>{task.dueDate}</p>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-[120px]">
                <div className="w-full h-2 bg-bg-3 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${task.progress}%` }}
                  />
                </div>
                <span className="text-xs text-text-muted whitespace-nowrap">Progress: {task.progress}%</span>
              </div>
            </div>
          );
        })}
        </div>
      )}
    </div>
  );
}

