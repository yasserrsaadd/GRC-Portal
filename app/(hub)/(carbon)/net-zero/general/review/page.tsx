import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JSX } from 'react';
import CollectedData from './_components/collected-data';
import DataAnomaly from './_components/data-anomaly';
import DataQuality from './_components/data-quality';
const Review = () => {
  const tabs: { value: string; label: string; content: JSX.Element }[] = [
    { value: 'collected-data', label: 'Collected Data', content: <CollectedData /> },
    { value: 'data-quality', label: 'Data Quality', content: <DataQuality /> },
    { value: 'data-anomaly', label: 'Data Anomaly', content: <DataAnomaly /> },
  ];
  return (
    <div>
      <Tabs defaultValue="collected-data" className="">
        <TabsList className="w-full h-auto flex flex-col sm:flex-row justify-start sm:justify-between gap-2 sm:gap-4 px-4 bg-bg-3">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="w-full sm:w-auto sm:flex-1 lg:max-w-[fit-content] font-semibold text-sm sm:text-base lg:text-xl pb-3 sm:pb-4 lg:pb-5 text-foreground data-[state=active]:text-primary dark:data-[state=active]:text-primary data-[state=active]:border-b-2 dark:data-[state=active]:!border-b-primary dark:data-[state=active]:border-transparent data-[state=active]:border-b-primary rounded-none shadow-none outline-none focus:ring-0 cursor-pointer transition-all duration-300 !bg-bg-3 whitespace-nowrap"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="bg-bg-3">
            {tab.content}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default Review;
