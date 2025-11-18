'use client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JSX } from 'react';

const DataTabs = ({ tabs }: { tabs: { value: string; label: string; content: JSX.Element }[] }) => {
  return (
    <div>
      <Tabs defaultValue={tabs[0].value} className="my-5">
        <TabsList className="w-full flex flex-col sm:flex-row justify-start sm:justify-between gap-2 sm:gap-3 lg:gap-5 bg-bg-3">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="w-full sm:w-auto sm:flex-1 dark:data-[state=active]:bg-primary dark:data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-sm sm:text-base lg:text-xl font-semibold p-3 sm:p-4 lg:p-6 text-foreground hover:bg-muted bg-muted whitespace-nowrap"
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
