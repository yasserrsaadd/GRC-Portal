'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface Comment {
  id: string;
  title: string;
  description: string;
  date: string;
  status: 'Needs Response' | 'Resolved' | 'In Progress' | 'Urgent';
}

export default function MyCommentsTab() {
  const [filter, setFilter] = useState('All Comments');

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
      title: 'On: Carbon Footprint Assessment',
      description: 'Updated emissions data for Q4 2024',
      date: 'Jan 2025',
      status: 'Resolved',
    },
    {
      id: '3',
      title: 'On: ESG Compliance Review',
      description: 'Please review the attached documentation',
      date: 'Dec 2024',
      status: 'In Progress',
    },
    {
      id: '4',
      title: 'On: Sustainability Report',
      description: 'Critical issue requires immediate attention',
      date: 'Dec 2024',
      status: 'In Progress',
    },
    {
      id: '5',
      title: 'On: Data Engine Update',
      description: 'Urgent: System update required',
      date: 'Nov 2024',
      status: 'Urgent',
    },
  ];

  const getStatusColor = (status: Comment['status']) => {
    switch (status) {
      case 'Needs Response':
        return 'bg-orange-500/20 text-orange-700 dark:text-orange-400';
      case 'Resolved':
        return 'bg-blue-500/20 text-blue-700 dark:text-blue-400';
      case 'In Progress':
        return 'bg-blue-500/20 text-blue-700 dark:text-blue-400';
      case 'Urgent':
        return 'bg-red-500/20 text-red-700 dark:text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-700 dark:text-gray-400';
    }
  };

  return (
    <div className="bg-bg-light p-6 rounded-lg border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text">My Comments</h3>
        <div className="relative">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="appearance-none bg-bg-light border border-border rounded-md px-4 py-2 pr-8 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option>All Comments</option>
            <option>Needs Response</option>
            <option>Resolved</option>
            <option>In Progress</option>
            <option>Urgent</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
        </div>
      </div>

      <div className="space-y-4">
        {comments
          .filter((comment) => {
            if (filter === 'All Comments') return true;
            return comment.status === filter;
          })
          .map((comment) => (
          <div
            key={comment.id}
            className="flex items-start justify-between gap-4 p-4 rounded-md border-l-4 border-primary hover:bg-bg-3 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-text mb-1">{comment.title}</h4>
              <p className="text-xs text-text-muted mb-2">{comment.description}</p>
              <p className="text-xs text-text-muted">{comment.date}</p>
            </div>
            <span
              className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap ${getStatusColor(comment.status)}`}
            >
              {comment.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

