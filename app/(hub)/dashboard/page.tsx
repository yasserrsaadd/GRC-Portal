'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import useDashboardStore from '@/lib/stores/useDashboardStore';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import CommentsView from './_components/CommentsView';
import TaskStatusBreakdown from './_components/StatCards';
import TaskPriorityView from './_components/TaskPriorityView';
import WelcomeSection from './_components/WelcomeSection';

export default function DashboardPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState('tasks');
  const { initializeDashboard, tasks, comments } = useDashboardStore();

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

  useEffect(() => {
    initializeDashboard();
  }, [initializeDashboard]);

  // Handle tab change - update URL search params
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const tabTriggerClass =
    'px-4 py-2 rounded-md transition-colors data-[state=active]:bg-primary/10 data-[state=active]:text-primary ' +
    'data-[state=inactive]:text-text-muted data-[state=inactive]:bg-transparent ' +
    'dark:data-[state=active]:bg-active-tab dark:data-[state=active]:text-primary ' +
    'dark:data-[state=inactive]:text-muted-foreground dark:data-[state=inactive]:bg-transparent ' +
    'dark:data-[state=active]:border-transparent';

  return (
    <div className="space-y-6">
      <WelcomeSection />

      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <div className="rounded-lg border border-border bg-background p-2 shadow-sm mb-4">
          <TabsList className="bg-transparent p-0 gap-1 h-auto">
            <TabsTrigger
              value="tasks"
              className={tabTriggerClass}
            >
              My Tasks <span className="ml-1">{tasks.length}</span>
            </TabsTrigger>
            <TabsTrigger
              value="comments"
              className={tabTriggerClass}
            >
              My Comments <span className="ml-1">{comments.length}</span>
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
          <CommentsView />
        </TabsContent>
      </Tabs>
    </div>
  );
}

