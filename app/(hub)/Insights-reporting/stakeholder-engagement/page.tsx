'use client';

import React from 'react';
import dynamicImport from 'next/dynamic';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Loading from './_components/common/loading';
import { triggerClass } from './utils/styles';
import { TabValue } from '@/lib/types/stakeholder.types';

// dynamic imports with SSR disabled
const Dashboard = dynamicImport(() => import('./_components/Dashboard/Dashboard'), { ssr: false, loading: () => <Loading /> });
const Interactions = dynamicImport(() => import('./_components/Interactions/Interactions'), { ssr: false, loading: () => <Loading /> });
const Incidents = dynamicImport(() => import('./_components/Incidents/Incidents'), { ssr: false, loading: () => <Loading /> });
const Feedback = dynamicImport(() => import('./_components/Feedback/Feedback'), { ssr: false, loading: () => <Loading /> });
const Questionnaire = dynamicImport(() => import('./_components/Questionnaire/Questionnaire'), { ssr: false, loading: () => <Loading /> });
const Analytics = dynamicImport(() => import('./_components/Analytics/Analytics'), { ssr: false, loading: () => <Loading /> });

const tabs: { value: TabValue; label: string }[] = [
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'interactions', label: 'Stakeholder Interactions' },
  { value: 'incidents', label: 'Incidents Management' },
  { value: 'feedback', label: 'Feedback Management' },
  { value: 'questionnaire', label: 'Questionnaire' },
  { value: 'analytics', label: 'Interactions Analytics' },
];

const Page = () => {
  return (
    <div className="flex flex-col gap-5 px-2 py-4 w-full">
      <h1 className="font-bold text-2xl text-accent">Stakeholder Engagement</h1>
      <div className="w-full">
        <Tabs defaultValue="dashboard" className="w-full mt-2">
          <TabsList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 w-full h-full gap-2 border border-subtle p-2 bg-white dark:bg-[#161616] text-muted">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} className={triggerClass}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="dashboard"><Dashboard /></TabsContent>
          <TabsContent value="interactions"><Interactions /></TabsContent>
          <TabsContent value="incidents"><Incidents /></TabsContent>
          <TabsContent value="feedback"><Feedback /></TabsContent>
          <TabsContent value="questionnaire"><Questionnaire /></TabsContent>
          <TabsContent value="analytics"><Analytics /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export const dynamic = 'force-dynamic';
export default Page;
