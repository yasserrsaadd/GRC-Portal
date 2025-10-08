import type React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { SurveyTabValue } from '@/lib/types/questionnaire.types';
import SurveyDistribute from '../../_components/Questionnaire/SurveyDistribute';
import SurveyResults from '../../_components/Questionnaire/SurveyResults';

const tabs: { value: SurveyTabValue; label: string }[] = [
  { value: 'distribute', label: 'Distribute' },
  { value: 'results', label: 'Results' },
];

const tabComponents: Record<SurveyTabValue, React.ReactElement> = {
  distribute: <SurveyDistribute />,
  results: <SurveyResults />,
};

const Page = () => {
  return (
    <Tabs defaultValue="distribute" className="mt-8 flex">
      <TabsList className="flex justify-between w-full h-full gap-4 p-2 text-muted">
        <h1 className="font-bold text-3xl text-accent">Survey Settings</h1>
        <div className="flex gap-4">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="px-4 py-2 border border-subtle bg-white data-[state=active]:border-accent cursor-pointer text-[16px] data-[state=active]:text-accent data-[state=active]:bg-[#E0F0F8]"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </div>
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value} className="mt-5">
          {tabComponents[tab.value]}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default Page;
