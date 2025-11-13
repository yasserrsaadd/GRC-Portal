'use client';

import { useAuthStore } from '@/lib/stores/authStore';

export default function WelcomeSection() {
  const { user } = useAuthStore();
  const userName = user?.name || 'User';
  const stats = [
    {
      title: 'Insights & Reporting',
      value: '2',
      trend: '3% from last month',
      trendClass: 'text-success',
    },
    {
      title: 'GRC',
      value: '6',
      trend: '5% from last month',
      trendClass: 'text-success',
    },
    {
      title: 'Carbon Footprint',
      value: '6',
      trend: '8% from last month',
      trendClass: 'text-danger',
    },
    {
      title: 'Tasks Completed',
      value: '9/40',
      trend: '22.5% complete',
      trendClass: 'text-text-muted',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-card p-8 shadow-sm">
        <div className="space-y-2 mb-6">
          <p className="text-3xl font-bold text-text">
            Welcome, <span className="text-primary">{userName}</span>
          </p>
          <p className="text-md text-text-muted">
            You have 11 tasks past due and 15 tasks to complete.
          </p>
        </div>

        <div className="border border-border rounded-md overflow-hidden bg-bg-light dark:bg-transparent">
          <table className="w-full">
            <tbody>
              <tr>
                {stats.map((stat, index) => (
                  <td 
                    key={stat.title} 
                    className={`py-5 px-6 transition-colors bg-bg-light dark:bg-[hsla(0,0%,100%,0.04)] ${index !== stats.length - 1 ? 'border-r border-border' : ''}`}
                  >
                    <p className="text-sm text-text-muted mb-2">{stat.title}</p>
                    <p className="text-2xl font-bold text-text mb-1">{stat.value}</p>
                    <p className={`text-sm  font-medium ${stat.trendClass}`}>{stat.trend}</p>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}