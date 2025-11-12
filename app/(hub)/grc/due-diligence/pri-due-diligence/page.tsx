import type React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { TabValue } from '@/lib/types/ddiligence.types';
import DDPageTitle from '../components/common/DDPageTitle';
import AiInsights from '../components/PRIDD/AiInsights/AiInsights';
import DueDiligence from '../components/PRIDD/DueDiligence/DueDiligence';
import PRIExport from '../components/PRIDD/PRIExport/PRIExport';
import PreInvestment from '../components/PRIDD/PreInvestment/PreInvestment';

const tabs: { value: TabValue; label: string }[] = [
  { value: 'preInvestment', label: 'Pre-Investment' },
  { value: 'dueDiligence', label: 'Due Diligence' },
  { value: 'aiInsights', label: 'Ai Insights' },
  { value: 'priExport', label: 'Pri Export' },
];

const tabComponents: Record<TabValue, React.ReactElement> = {
  preInvestment: <PreInvestment />,
  dueDiligence: <DueDiligence />,
  aiInsights: <AiInsights />,
  priExport: <PRIExport />,
};

const Page = () => {
  return (
    <div className="mt-5">
      <DDPageTitle title="PRI-Aligned Responsible Investment DD Platform" />
      <div>
        <Tabs defaultValue="preInvestment" className="w-full mt-8">
          <TabsList className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 w-full h-full gap-5 border border-subtle p-2 bg-white dark:bg-bg-2 text-muted">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="border-subtle data-[state=active]:border-0 text-[14px] p-3 cursor-pointer hover:bg-bg-4 hover:bg-bg-4 data-[state=active]:bg-primary-muted/20 data-[state=active]:dark:bg-[#253133] data-[state=active]:border-l-4 data-[state=active]:border-l-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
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
      </div>
    </div>
  );
};

export default Page;
