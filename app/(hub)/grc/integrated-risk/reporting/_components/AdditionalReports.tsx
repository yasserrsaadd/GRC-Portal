import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileSpreadsheet } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { IoIosSettings } from "react-icons/io";
import { BiFile } from "react-icons/bi";

const reports = [
  {
    icon: FileSpreadsheet,
    title: 'Risk Register Export',
    description: 'Complete risk inventory',
    iconColor: 'text-gray-600 dark:text-gray-400',
    badge: 'Excel',
  },
  {
    icon: IoIosSettings,
    title: 'Control Effectiveness Report',
    description: 'Quarterly control assessment',
    iconColor: 'text-gray-600 dark:text-gray-400',
    badge: 'PDF',
  },
];

export function AdditionalReports() {
  return (
    <Card className='border-[#E8E7EA] dark:border-gray-700'>
      <CardHeader>
        <CardTitle className="text-lg text-[#494949] dark:text-[#c4c4c4] flex items-center gap-2">
          <BiFile className="w-5 h-5" />
          Additional Reports
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {reports.map((report, index) => {
          const Icon = report.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition-colors"
            >
              <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full">
                <Icon className={`w-5 h-5 ${report.iconColor}`} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white text-sm">
                  {report.title}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {report.description}
                </p>
                <div>
                  <Badge
                  variant="outline"
                  className="text-xs bg-[#F2F2F7] text-[#A8B7B8] rounded-full px-4 border-none dark:bg-[#2C2C2E]"
                >
                  {report.badge}
                </Badge>
                <Button variant="link" size="sm" className=" text-[#1CB042] dark:text-[#2cf05d]">
                  Generate →
                </Button>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
