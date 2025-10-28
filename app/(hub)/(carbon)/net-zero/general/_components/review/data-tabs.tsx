'use client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JSX } from 'react';

const DataTabs = ({ tabs }: { tabs: { value: string; label: string; content: JSX.Element }[] }) => {
  return (
    <div>
      <Tabs defaultValue={tabs[0].value} className="my-5">
        <TabsList className="w-full flex justify-between gap-5 ">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="data-[state=active]:bg-primary bg-brand-light data-[state=active]:text-white text-xl font-semibold p-6  text-link hover:bg-primary/10 bg-primary/15 text-primary"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            {tab.content}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default DataTabs;
