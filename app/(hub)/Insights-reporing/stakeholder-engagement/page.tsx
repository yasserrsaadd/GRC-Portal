import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Dashboard from './_components/Dashboard/Dashboard';
import Interactions from './_components/Interactions/Interactions';
import Incidents from './_components/Incidents/Incidents';
import { Suspense } from 'react';
import Feedback from './_components/Feedback/Feedback';
import Questionnaire from './_components/Questionnaire/Questionnaire';
import Analytics from './_components/Analytics/Analytics';
import Loading from './_components/common/loading';
import { triggerClass } from './utils/styles';
import { TabValue } from '@/lib/types/stakeholder.types';

const tabs: { value: TabValue; label: string }[] = [
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'interactions', label: 'Stakeholder Interactions' },
  { value: 'incidents', label: 'Incidents Management' },
  { value: 'feedback', label: 'Feedback Management' },
  { value: 'questionnaire', label: 'Questionnaire' },
  { value: 'analytics', label: 'Interactions Analytics' },
];

const tabComponents: Record<TabValue, React.ReactElement> = {
  dashboard: (
    <Suspense fallback={<Loading />}>
      <Dashboard />
    </Suspense>
  ),
  interactions: (
    <Suspense fallback={<Loading />}>
      <Interactions />
    </Suspense>
  ),
  incidents: (
    <Suspense fallback={<Loading />}>
      <Incidents />
    </Suspense>
  ),
  feedback: (
    <Suspense fallback={<Loading />}>
      <Feedback />
    </Suspense>
  ),
  questionnaire: (
    <Suspense fallback={<Loading />}>
      <Questionnaire />
    </Suspense>
  ),
  analytics: (
    <Suspense fallback={<Loading />}>
      <Analytics />
    </Suspense>
  ),
};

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
          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="mt-5">
              {tabComponents[tab.value]}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default Page;
