import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { AiOutlineClockCircle } from "react-icons/ai";
import { AiOutlineSearch } from "react-icons/ai";

const history = [
  {
    icon: TrendingUp,
    title: 'Board Risk Committee Report Q4 2024',
    date: '2024-12-18',
    iconBg: 'bg-teal-100 dark:bg-teal-900/30',
    iconColor: 'text-teal-600 dark:text-teal-400',
  },
  {
    icon: AiOutlineSearch,
    title: 'Internal Audit - Procurement',
    date: '2024-12-15',
    iconBg: 'bg-orange-100 dark:bg-orange-900/30',
    iconColor: 'text-orange-600 dark:text-orange-400',
  },
];

export function RecentReportHistory() {
  return (
    <Card className='border-[#E8E7EA] dark:border-gray-700'>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex text-[#494949] dark:text-[#c4c4c4] items-center gap-2">
            <AiOutlineClockCircle className="w-5 h-5" />
            Recent Report History
          </CardTitle>
          <Button variant="link" className="text-xs text-[#1CB042] dark:text-[#2cf05d]">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {history.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-lg border border-[#E8E7EA] dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 ${item.iconBg} rounded-full`}>
                  <Icon className={`w-5 h-5 ${item.iconColor}`} />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white text-sm">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {item.date}
                  </p>
                </div>
              </div>
              <Badge
                variant="outline"
                className="text-xs bg-[#F2F2F7] text-[#A8B7B8] rounded-full px-4 border-none dark:bg-[#2C2C2E]"
              >
                PDF
              </Badge>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
