import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CollectedData from './collected-data';
import DataQuality from './data-quality';
import DataAnomaly from './data-anomaly';
import { JSX } from 'react';
const Review = () => {
  const tabs: { value: string; label: string; content: JSX.Element }[] = [
    { value: 'collected-data', label: 'Collected Data', content: <CollectedData /> },
    { value: 'data-quality', label: 'Data Quality', content: <DataQuality /> },
    { value: 'data-anomaly', label: 'Data Anomaly', content: <DataAnomaly /> },
  ];
  return (
    <div>
      <Tabs defaultValue="collected-data" className="">
        <TabsList className="w-full flex justify-between p-8">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className=" max-w-[fit-content] font-semibold text-xl pb-5 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-b-primary rounded-none shadow-none outline-none focus:ring-0 cursor-pointer transition-all duration-300"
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

export default Review;
