'use client';

import NextDynamic from 'next/dynamic';
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { TabValue } from '@/lib/types/stakeholder.types';
import { triggerClass } from './utils/styles';

// Dynamically load panels; choose which ones need SSR
const Dashboard = NextDynamic(() => import('./_components/Dashboard/Dashboard'), {
  ssr: true,
});
const Interactions = NextDynamic(() => import('./_components/Interactions/Interactions'), {
  ssr: false, // client-only to avoid build-time execution
});
const Incidents = NextDynamic(() => import('./_components/Incidents/Incidents'), {
  // loading: () => <Loading />,
  ssr: false,
});
const Feedback = NextDynamic(() => import('./_components/Feedback/Feedback'), {
  ssr: false,
});
const Questionnaire = NextDynamic(() => import('./_components/Questionnaire/Questionnaire'), {
  ssr: false,
});
const Analytics = NextDynamic(() => import('./_components/Analytics/Analytics'), {
  ssr: false,
});

const tabs: { value: TabValue; label: string }[] = [
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'interactions', label: 'Stakeholder Interactions' },
  { value: 'incidents', label: 'Incidents Management' },
  { value: 'feedback', label: 'Feedback Management' },
  { value: 'questionnaire', label: 'Questionnaire' },
  { value: 'analytics', label: 'Interactions Analytics' },
];

const Page = () => {
  const [active, setActive] = React.useState<TabValue>('dashboard');

  return (
    <div className="flex flex-col gap-5 px-2 py-4 w-full">
      <h1 className="font-bold text-2xl text-accent">Stakeholder Engagement</h1>
      <div className="w-full">
        <Tabs
          value={active}
          onValueChange={(v) => setActive(v as TabValue)}
          className="w-full mt-2"
        >
          <TabsList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 w-full h-full gap-2 border border-subtle p-2 bg-white dark:bg-bg-2 text-muted">
            {tabs.map((tab) => (
              <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className={`${triggerClass} tab-${tab.value}`}
                  data-cy={`tab-${tab.value}`} 
                >
                  {tab.label}
             </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent
            value="dashboard"
            forceMount={true}
            hidden={active !== 'dashboard'}
            className="mt-5"
          >
            <Dashboard />
          </TabsContent>
          <TabsContent
            value="interactions"
            forceMount={true}
            hidden={active !== 'interactions'}
            className="mt-5"
          >
            <Interactions />
          </TabsContent>
          <TabsContent
            value="incidents"
            forceMount={true}
            hidden={active !== 'incidents'}
            className="mt-5"
          >
            <Incidents />
          </TabsContent>
          <TabsContent
            value="feedback"
            forceMount={true}
            hidden={active !== 'feedback'}
            className="mt-5"
          >
            <Feedback />
          </TabsContent>
          <TabsContent
            value="questionnaire"
            forceMount={true}
            hidden={active !== 'questionnaire'}
            className="mt-5"
          >
            <Questionnaire />
          </TabsContent>
          <TabsContent
            value="analytics"
            forceMount={true}
            hidden={active !== 'analytics'}
            className="mt-5"
          >
            <Analytics />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export const dynamic = 'force-dynamic';
export default Page;
