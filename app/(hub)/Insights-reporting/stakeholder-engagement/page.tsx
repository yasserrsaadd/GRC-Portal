'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { TabValue } from '@/lib/types/stakeholder.types';
import NextDynamic from 'next/dynamic';
import React from 'react';
import Loading from './_components/common/loading';
import { triggerClass } from './utils/styles';

// Dynamically load panels; choose which ones need SSR
const Dashboard = NextDynamic(() => import('./_components/Dashboard/Dashboard'), {
  loading: () => <Loading />,
  ssr: false,
});
const Interactions = NextDynamic(() => import('./_components/Interactions/Interactions'), {
  loading: () => <Loading />,
  ssr: false, // client-only to avoid build-time execution
});
const Incidents = NextDynamic(() => import('./_components/Incidents/Incidents'), {
  loading: () => <Loading />,
  ssr: false,
});
const Feedback = NextDynamic(() => import('./_components/Feedback/Feedback'), {
  loading: () => <Loading />,
  ssr: false,
});
const Questionnaire = NextDynamic(() => import('./_components/Questionnaire/Questionnaire'), {
  loading: () => <Loading />,
  ssr: false,
});
const Analytics = NextDynamic(() => import('./_components/Analytics/Analytics'), {
  loading: () => <Loading />,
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
        <Tabs value={active} onValueChange={(v) => setActive(v as TabValue)} className="w-full mt-2">
          <TabsList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 w-full h-full gap-2 border border-subtle p-2 bg-white dark:bg-[#161616] text-muted">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} className={triggerClass}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Only mount the active panel */}
          <TabsContent value="dashboard" className="mt-5">
            {active === 'dashboard' ? <Dashboard /> : null}
          </TabsContent>
          <TabsContent value="interactions" className="mt-5">
            {active === 'interactions' ? <Interactions /> : null}
          </TabsContent>
          <TabsContent value="incidents" className="mt-5">
            {active === 'incidents' ? <Incidents /> : null}
          </TabsContent>
          <TabsContent value="feedback" className="mt-5">
            {active === 'feedback' ? <Feedback /> : null}
          </TabsContent>
          <TabsContent value="questionnaire" className="mt-5">
            {active === 'questionnaire' ? <Questionnaire /> : null}
          </TabsContent>
          <TabsContent value="analytics" className="mt-5">
            {active === 'analytics' ? <Analytics /> : null}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export const dynamic = 'force-dynamic';
export default Page;
