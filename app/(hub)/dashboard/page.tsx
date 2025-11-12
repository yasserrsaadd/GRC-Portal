'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import RecentActivities from './_components/RecentActivities';
import TaskPriorityView from './_components/TaskPriorityView';
import TaskStatusBreakdown from './_components/TaskStatusBreakdown';
import WelcomeSection from './_components/WelcomeSection';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <WelcomeSection />
      
      <Tabs defaultValue="tasks" className="w-full">
        <div className="rounded-lg border border-gray-200 bg-white p-2 shadow-sm mb-4">
          <TabsList className="bg-transparent p-0 gap-0 h-auto">
            <TabsTrigger 
              value="tasks" 
              className="px-4 py-2 rounded-md data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=inactive]:text-text-muted data-[state=inactive]:bg-transparent"
            >
              My Tasks <span className="ml-1">4</span>
            </TabsTrigger>
            <TabsTrigger 
              value="comments" 
              className="px-4 py-2 rounded-md data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=inactive]:text-text-muted data-[state=inactive]:bg-transparent"
            >
              My Comments <span className="ml-1">4</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="tasks">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TaskPriorityView />
            <TaskStatusBreakdown />
          </div>
        </TabsContent>

        <TabsContent value="comments">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TaskPriorityView filterType="comments" />
            <TaskStatusBreakdown />
          </div>
        </TabsContent>
      </Tabs>

      <RecentActivities />
    </div>
  );
}

