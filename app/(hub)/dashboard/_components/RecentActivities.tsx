'use client';

import Link from 'next/link';

interface Activity {
  id: string;
  description: string;
  date: string;
}

export default function RecentActivities() {
  const activities: Activity[] = [
    {
      id: '1',
      description: 'Water & Marine Resources policy updated',
      date: 'Oct 2024',
    },
    {
      id: '2',
      description: 'Carbon footprint report generated',
      date: 'Oct 2024',
    },
    {
      id: '3',
      description: 'ESG compliance review completed',
      date: 'Sep 2024',
    },
    {
      id: '4',
      description: 'Sustainability assessment submitted',
      date: 'Sep 2024',
    },
  ];

  return (
    <div className="bg-bg-light p-6 rounded-lg border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text">Recent Activities</h3>
        <Link
          href="#"
          className="text-sm text-primary hover:underline font-medium"
        >
          View All
        </Link>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="pb-4 border-b border-border last:border-0 last:pb-0">
            <p className="text-sm text-text mb-1">{activity.description}</p>
            <p className="text-xs text-text-muted">{activity.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

