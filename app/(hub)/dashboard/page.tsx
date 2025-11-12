'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import RecentActivities from './_components/RecentActivities';
import TaskPriorityView from './_components/TaskPriorityView';
import TaskStatusBreakdown from './_components/TaskStatusBreakdown';
import WelcomeSection from './_components/WelcomeSection';

export default function DashboardPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState('tasks');

  // Read the tab from URL search params on mount and when searchParams change
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'tasks' || tabParam === 'comments') {
      setActiveTab(tabParam);
    } else {
      // If no tab param or invalid value, default to 'tasks'
      setActiveTab('tasks');
    }
  }, [searchParams]);

  // Handle tab change - update URL search params
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="space-y-6">
      <WelcomeSection />
      
      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <div className="rounded-lg border border-border bg-card p-2 shadow-sm mb-4">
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

