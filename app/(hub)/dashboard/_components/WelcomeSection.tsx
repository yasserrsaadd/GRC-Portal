'use client';

import { useAuthStore } from '@/lib/stores/authStore';
import useDashboardStore from '@/lib/stores/useDashboardStore';

export default function WelcomeSection() {
  const { user } = useAuthStore();
  const { taskStats, loading } = useDashboardStore();
  const userName = user?.name || 'User';

  const stats = [
    {
      title: 'Total Tasks',
      value: taskStats.totalTasks.toString(),
      trend: taskStats.totalTasks > 0
        ? `${Math.round((taskStats.finished / taskStats.totalTasks) * 100)}% complete`
        : '0% complete',
      trendClass: 'text-text-muted',
      type: 'normal',
    },
    {
      title: 'Finished',
      value: taskStats.finished.toString(),
      trend: taskStats.totalTasks > 0
        ? `${Math.round((taskStats.finished / taskStats.totalTasks) * 100)}% complete`
        : '0% complete',
      trendClass: 'text-success',
      type: 'good',
    },
    {
      title: 'Upcoming',
      value: taskStats.upcoming.toString(),
      trend: taskStats.totalTasks > 0
        ? `${Math.round((taskStats.upcoming / taskStats.totalTasks) * 100)}% of total`
        : '0% of total',
      trendClass: 'text-text-muted',
      type: 'normal',
    },
    {
      title: 'Past Due',
      value: taskStats.pastDue.toString(),
      trend: taskStats.totalTasks > 0
        ? `${Math.round((taskStats.pastDue / taskStats.totalTasks) * 100)}% of total`
        : '0% of total',
      trendClass: 'text-danger',
      type: 'bad',
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="rounded-lg border border-border-main bg-background p-8 shadow-sm">
          <div className="space-y-2 mb-6">
            <p className="text-3xl font-bold text-text">
              Welcome, <span className="text-primary">{userName}</span>
            </p>
            <p className="text-md text-text-muted">Loading dashboard data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border-main bg-background p-8 shadow-sm">
        <div className="space-y-2 mb-6">
          <p className="text-3xl font-bold text-text">
            Welcome, <span className="text-primary">{userName}</span>
          </p>
          <p className="text-md text-text-muted">
            You have {taskStats.pastDue} tasks past due and {taskStats.incomplete} tasks to complete.
          </p>
        </div>

        <div className="border border-border-main rounded-md overflow-hidden bg-bg-light dark:bg-transparent">
          <table className="w-full">
            <tbody>
              <tr>
                {stats.map((stat, index) => (
                  <td
                    key={stat.title}
                    className={`py-5 px-6 transition-colors bg-bg-light ${index !== stats.length - 1 ? 'border-r border-border-main' : ''}`}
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