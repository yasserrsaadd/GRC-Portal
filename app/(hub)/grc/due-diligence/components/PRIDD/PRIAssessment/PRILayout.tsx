import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import React from 'react';
import Environment from './Environment';
import Governance from './Governance';
import Social from './Social';
import { PRITabValue } from '@/lib/types/ddiligence.types';

const tabs: { value: PRITabValue; label: string }[] = [
  { value: 'environment', label: 'Environment' },
  { value: 'governance', label: 'Governance' },
  { value: 'social', label: 'Social' },
];

const tabComponents: Record<PRITabValue, React.ReactElement> = {
  environment: <Environment />,
  governance: <Governance />,
  social: <Social />,
};

function PRILayout() {
  return (
    <Tabs defaultValue="environment" className="w-full mt-6">
      <TabsList className="grid grid-cols-1 sm:grid-cols-3 w-full h-full gap-5 border border-subtle p-2 bg-white dark:bg-[#161616] text-muted">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="border-subtle data-[state=active]:border text-[14px] p-3 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] transition-all duration-300 data-[state=active]:border-accent data-[state=active]:text-accent data-[state=active]:shadow-none"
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

export default PRILayout;
