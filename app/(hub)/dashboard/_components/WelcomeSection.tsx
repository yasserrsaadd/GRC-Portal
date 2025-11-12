'use client';

import { useAuthStore } from '@/lib/stores/authStore';

export default function WelcomeSection() {
  const { user } = useAuthStore();
  const userName = user?.name || 'Sarah Johnson';
  const stats = [
    {
      title: 'Insights & Reporting',
      value: '2',
      trend: '3% from last month',
      trendClass: 'text-teal-500',
    },
    {
      title: 'GRC',
      value: '6',
      trend: '5% from last month',
      trendClass: 'text-teal-500',
    },
    {
      title: 'Carbon Footprint',
      value: '6',
      trend: '8% from last month',
      trendClass: 'text-red-600',
    },
    {
      title: 'Tasks Completed',
      value: '9/40',
      trend: '22.5% complete',
      trendClass: 'text-gray-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
        <div className="space-y-2 mb-6">
          <p className="text-3xl font-bold text-gray-900">
            Welcome, <span className="text-teal-600">{userName}</span>
          </p>
          <p className="text-md text-gray-500">
            You have 11 tasks past due and 15 tasks to complete.
          </p>
        </div>

        <div className="border border-gray-200 rounded-md overflow-hidden">
          <table className="w-full">
            <tbody>
              <tr>
                {stats.map((stat, index) => (
                  <td 
                    key={stat.title} 
                    className={`py-5 px-6 ${index !== stats.length - 1 ? 'border-r border-gray-200' : ''}`}
                  >
                    <p className="text-sm text-gray-500 mb-2">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                    <p className={`text-sm font-medium ${stat.trendClass}`}>{stat.trend}</p>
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