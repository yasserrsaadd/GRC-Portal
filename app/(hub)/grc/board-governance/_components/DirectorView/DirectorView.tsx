'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { tabsData } from '@/data/BoardGovernance';
import { CommitteeTabContent } from './CommitteeTabContent';

function DirectorView() {
  const defaultTabId = tabsData[0]?.id || 'board';
  return (
    <div className="bg-bg-light p-4 border border-border rounded-md">
      <h3 className="text-xl font-semibold mb-6">My Boards & Committees</h3>

      <Tabs defaultValue={defaultTabId} className="w-full">
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto gap-4 bg-transparent mb-6">
          {tabsData.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="p-4 h-auto flex flex-col items-start justify-start border border-border data-[state=active]:border-primary dark:data-[state=active]:border-primary data-[state=active]:shadow-md data-[state=active]:bg-primary/10 rounded-md"
            >
              <h4 className="text-lg text-primary font-bold mb-2">{tab.title}</h4>
              <p className="text-sm text-text-muted">Next: {tab.nextMeetingDate}</p>
            </TabsTrigger>
          ))}
        </TabsList>

        {tabsData.map((tab) => (
          <TabsContent key={tab.id} value={tab.id}>
            <CommitteeTabContent data={tab} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

export default DirectorView;
