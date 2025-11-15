'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useDashboardStore from '@/lib/stores/useDashboardStore';
import { useMemo, useState } from 'react';

export default function TaskPriorityView() {
  const [filter, setFilter] = useState('All Tasks');
  const { tasks: storeTasks } = useDashboardStore();

  // Transform API tasks to display format
  const tasks = useMemo(() => {
    return storeTasks.map((task) => {
      const isOverdue = task.due_date && new Date(task.due_date) < new Date();
      const isCompleted = task.status === 'Completed';
      const dueDate = task.due_date
        ? new Date(task.due_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        : 'No due date';

      return {
        id: task.id.toString(),
        title: task.title,
        category: task.priority,
        dueDate: isOverdue && !isCompleted ? `Past due - ${dueDate}` : dueDate,
        progress: isCompleted ? 100 : 30, // Default progress for non-completed tasks
        priority: isOverdue && !isCompleted ? 'past-due' as const :
          task.status === 'To Do' ? 'upcoming' as const :
            'future' as const,
        status: task.status,
      };
    });
  }, [storeTasks]);


  return (
    <div className="bg-bg-light p-6 rounded-lg border border-border-main">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text">Task Priority View</h3>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All Tasks" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All Tasks">All Tasks</SelectItem>
            <SelectItem value="Past Due">Past Due</SelectItem>
            <SelectItem value="Upcoming">Upcoming</SelectItem>
            <SelectItem value="In Progress">In Progress</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {tasks.filter((task) => {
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
                  </div>
                  <p className={`text-xs ${getDueDateColor()}`}>{task.dueDate}</p>
                </div>
                <div>
                  <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-accent text-primary whitespace-nowrap">
                    {task.category}
                  </span>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

