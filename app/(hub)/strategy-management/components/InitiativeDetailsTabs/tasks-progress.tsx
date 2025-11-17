'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRightIcon } from "lucide-react";
import { useRouter } from "next/navigation";

interface TaskSummary {
  label: string;
  count: number;
  color: 'gray' | 'green' | 'blue' | 'red';
}

export default function TasksProgress() {
  const router = useRouter();

  const taskSummaries: TaskSummary[] = [
    { label: 'Total Tasks', count: 24, color: 'gray' },
    { label: 'Completed', count: 18, color: 'green' },
    { label: 'In Progress', count: 5, color: 'blue' },
    { label: 'Overdue', count: 1, color: 'red' }
  ];

  const getColorClasses = (color: TaskSummary['color']) => {
    const colorMap = {
      gray: { bg: 'bg-background dark:bg-active-overlay', border: 'border-gray-200', text: 'text-muted-foreground' },
      green: { bg: 'bg-green-100 dark:bg-[#0A3D0B14]', border: 'border-green-200', text: 'text-green-600' },
      blue: { bg: 'bg-blue-100 dark:bg-[#00474F14]', border: 'border-blue-200', text: 'text-blue-600' },
      red: { bg: 'bg-red-100 dark:bg-[#4F000014]', border: 'border-red-200', text: 'text-red-600' }
    };
    return colorMap[color];
  };

  return (
    <div className="p-4">
      {/* Task Summary Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Task Summary</h2>
          <Button onClick={() => router.push('/dashboard')}>
            View in Dashboard
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {taskSummaries.map((summary, index) => {
            const colors = getColorClasses(summary.color);
            return (
              <Card key={index} className={`${colors.bg} ${colors.border}`}>
                <CardContent className="p-4">
                  <p className={`text-3xl font-bold ${colors.text}`}>{summary.count}</p>
                  <p className={`text-sm ${colors.text}`}>{summary.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Integration with Task Dashboard Section */}
      <div>
        <h2 className="text-xl font-bold mb-4">Integration with Task Dashboard</h2>
        <Card className="bg-blue-50 dark:bg-[#00474F14]">
          <CardContent className="p-4">
            <p className="text-muted-foreground mb-4">
              All tasks for this initiative are managed through your existing task dashboard.
              Progress updates automatically sync with this strategic overview.
            </p>

            <div className="flex space-x-4">
              <Button variant="link" className="text-blue-600 hover:text-blue-800 px-0">
                <ArrowRightIcon size={18} className="mr-2" /> Sync Tasks Now
              </Button>

              <Button variant="link" className="text-gray-600 hover:text-gray-800 px-0">
                <ArrowRightIcon size={18} className="mr-2" /> Create New Task
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
