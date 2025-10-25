import React from 'react';
import { Shield, FileText } from 'lucide-react';
import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { LuInfo } from "react-icons/lu";

const stats = [
  {
    label: 'Total Risks',
    value: '124',
    icon: TbBrandGoogleAnalytics,
    iconColor: 'text-blue-600',
  },
  {
    label: 'Active Controls',
    value: '89',
    icon: Shield,
    iconColor: 'text-green-600',
  },
  {
    label: 'Active Audits',
    value: '3',
    icon: FileText,
    iconColor: 'text-orange-600',
  },
  {
    label: 'Action Items',
    value: '27',
    icon: LuInfo,
    iconColor: 'text-pink-600',
  },
];

export function StatsCards() {
  return (
    <div className="mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="p-4 flex items-center justify-between border-2 border-[#E8E7EA] rounded-lg"
            >
              <div>
                <p className="text-sm text-[#010D0E] dark:text-gray-400 mb-1">
                  {stat.label}
                </p>
                <p className={`text-3xl font-bold dark:text-white ${stat.iconColor}`}>
                  {stat.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg`}>
                <Icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
