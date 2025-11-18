import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { SurveyTabValue } from '@/lib/types/questionnaire.types';
import type React from 'react';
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
        <h1 className="font-bold text-3xl text-primary">Survey Settings</h1>
        <div className="flex gap-4">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="px-4 py-2 border border-border bg-background data-[state=active]:border-primary cursor-pointer text-[16px] data-[state=active]:text-primary data-[state=active]:bg-primary/10"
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
