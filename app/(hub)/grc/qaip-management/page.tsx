'use client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { QAIPTabValue } from '@/lib/types/qaip.types';
import { useState } from 'react';
import Dashboard from './components/Dashboard/Dashboard';
import Setup from './components/Setup/Setup';
import Standards from './components/Standards/Standards';

const tabs: { value: QAIPTabValue; label: string }[] = [
  { value: 'setup', label: 'Setup' },
  { value: 'standards', label: 'Standards' },
  { value: 'dashboard', label: 'Dashboard' },
];

const Page = () => {
  const [activeTab, setActiveTab] = useState<QAIPTabValue>('setup');

  const handleImportComplete = () => {
    // Switch to standards tab after import completes
    setActiveTab('standards');
  };

  const tabComponents: Record<QAIPTabValue, React.ReactElement> = {
    setup: <Setup onImportComplete={handleImportComplete} />,
    standards: <Standards />,
    dashboard: <Dashboard />,
  };

  return (
    <div className="px-8 pt-8">
      <h1 className="text-accent text-2xl font-bold">QAIP Management</h1>

      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as QAIPTabValue)}
        className="w-full mt-8"
      >
        <TabsList className="grid grid-cols-1 sm:grid-cols-3 w-full h-full border border-subtle p-1 bg-white dark:bg-[#161616] text-muted">
          {tabs.map((tab, i) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className={`data-[state=active]:shadow-none data-[state=active]:text-accent cursor-pointer text-[19px] ${i === 0 || i === 1 ? ' sm:border-2 border-b-subtle sm:border-r-accent sm:border-b-0 rounded-none' : ''}  group`}
            >
              <div className="w-[90%] p-3 rounded-lg transition-all duration-300 group-hover:bg-[#F3F4F6] dark:hover:bg-[#253133] group-hover:text-accent">
                {tab.label}
              </div>
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-4">
            {tabComponents[tab.value]}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default Page;
