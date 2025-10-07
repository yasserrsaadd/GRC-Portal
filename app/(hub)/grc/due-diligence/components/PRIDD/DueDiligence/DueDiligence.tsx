import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DDTabValue } from '@/lib/types/ddiligence.types';
import React from 'react';
import ValueAnalysis from './ValueAnalysis';
import PRIAssessment from '../PRIAssessment/PRIAssessment';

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
      <TabsList className="grid grid-cols-1 sm:grid-cols-2 w-full h-full gap-5 border border-subtle p-2 bg-white dark:bg-[#161616] text-muted">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="border-subtle data-[state=active]:border text-[14px] p-3 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] data-[state=active]:bg-[#E6F2F4] data-[state=active]:dark:bg-[#253133] data-[state=active]:border-accent data-[state=active]:border-l-accent data-[state=active]:text-accent data-[state=active]:shadow-none"
          >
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
  );
}

export default DueDiligence;
