import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { ESGTabValue } from '@/lib/types/ddiligence.types';
import DDPageTitle from '../components/common/DDPageTitle';
import Assessment from './components/Assessment';
import Report from './components/Report';

const tabs: { value: ESGTabValue; label: string }[] = [
  { value: 'assessment', label: 'Assessment' },
  { value: 'report', label: 'Report' },
];

const tabComponents: Record<ESGTabValue, React.ReactElement> = {
  assessment: <Assessment />,
  report: <Report />,
};

const Page = () => {
  return (
    <div className="p-5">
      <DDPageTitle title="ESG Due Diligence" />
      <div>
        <Tabs defaultValue="assessment" className="w-full mt-8">
          <TabsList className="grid grid-cols-1 sm:grid-cols-2 w-full h-full gap-5 border border-subtle p-4 bg-white dark:bg-[#161616] text-muted">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="border-subtle data-[state=active]:border-0 text-[18px] p-3 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] data-[state=active]:bg-[#E6F2F4] data-[state=active]:dark:bg-[#253133] data-[state=active]:border-l-4 data-[state=active]:border-l-accent data-[state=active]:text-accent data-[state=active]:shadow-none"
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
