'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { tabsData } from '@/data/BoardGovernance';
import { CommitteeTabContent } from './CommitteeTabContent';

function DirectorView() {
  const defaultTabId = tabsData[0]?.id || 'board';
  return (
    <div className="bg-muted/50 p-4 border-2 border-border rounded-md">
      <h3 className="text-xl font-semibold mb-6">My Boards & Committees</h3>

      <Tabs defaultValue={defaultTabId} className="w-full">
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto gap-2 bg-transparent mb-6">
          {tabsData.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md p-4 h-auto flex flex-col items-start justify-start border-2 border-border data-[state=active]:border-primary bg-white rounded-md"
            >
              <h4 className="text-lg font-semibold mb-2">{tab.title}</h4>
              <p className="text-sm opacity-70">Next: {tab.nextMeetingDate}</p>
            </TabsTrigger>
          ))}
        </TabsList>

        {tabsData.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="bg-white rounded-md">
            <CommitteeTabContent data={tab} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

export default DirectorView;
