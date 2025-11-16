'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { DDTabValue } from '@/lib/types/ddiligence.types';
import type React from 'react';
import PRIAssessment from '../PRIAssessment/PRIAssessment';
import ValueAnalysis from './ValueAnalysis';

const tabs: { value: DDTabValue; label: string }[] = [
  { value: 'analysis', label: 'AI Value Analysis' },
  { value: 'assessment', label: 'PRI-Aligned ESG Assessment' },
];

const tabComponents: Record<DDTabValue, React.ReactElement> = {
  analysis: <ValueAnalysis />,
  assessment: <PRIAssessment />,
};

function DueDiligence() {
  return (
    <Tabs defaultValue="analysis" className="w-full">
      <TabsList className="grid grid-cols-1 sm:grid-cols-2 w-full h-full gap-5 border border-subtle p-2 bg-white dark:bg-bg-2 text-muted">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="border-subtle data-[state=active]:border text-[14px] p-3 cursor-pointer hover:bg-bg-4 hover:bg-bg-4 transition-all duration-300 data-[state=active]:border-accent data-[state=active]:text-primary data-[state=active]:shadow-none"
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value} className="mt-4">
          {tabComponents[tab.value]}
        </TabsContent>
      ))}
    </Tabs>
  );
}

export default DueDiligence;
