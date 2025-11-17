'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRightIcon } from "lucide-react";
import { useRouter } from "next/navigation";

export default function TasksProgress() {
  const router = useRouter();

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
          {/* Total Tasks */}
          <Card className="bg-background dark:bg-active-overlay border-gray-200">
            <CardContent className="p-4">
              <p className="text-3xl font-bold text-muted-foreground">24</p>
              <p className="text-sm text-muted-foreground">Total Tasks</p>
            </CardContent>
          </Card>

          {/* Completed Tasks */}
          <Card className="bg-green-100 dark:bg-[#0A3D0B14] border-green-200">
            <CardContent className="p-4">
              <p className="text-3xl font-bold text-green-600">18</p>
              <p className="text-sm text-green-600">Completed</p>
            </CardContent>
          </Card>

          {/* In Progress Tasks */}
          <Card className="bg-blue-100 dark:bg-[#00474F14] border-blue-200">
            <CardContent className="p-4">
              <p className="text-3xl font-bold text-blue-600">5</p>
              <p className="text-sm text-blue-600">In Progress</p>
            </CardContent>
          </Card>

          {/* Overdue Tasks */}
          <Card className="bg-red-100 dark:bg-[#4F000014] border-red-200">
            <CardContent className="p-4">
              <p className="text-3xl font-bold text-red-600">1</p>
              <p className="text-sm text-red-600">Overdue</p>
            </CardContent>
          </Card>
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
