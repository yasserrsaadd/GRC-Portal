import TabsView from "./TabsView";
import { SmartFramework, type FrameworkCard } from './SmartFramework';

export default function DataCollection({ percentComplete }: { percentComplete: number }) {
  const frameworksData: FrameworkCard[] = [
    {
      id: 'issb',
      abbreviation: 'ISSB',
      description: 'General Requirements',
      coverage: 78,
      requirements: '6/8 requirements',
    },
    {
      id: 'gri',
      abbreviation: 'GRI',
      description: 'Universal Standards 2021',
      coverage: 92,
      requirements: '12/15 requirements',
    },
        {
      id: 'tnfd',
      abbreviation: 'TNFD',
      description: 'Climate (incl. TCFD)',
      coverage: 71,
      requirements: '6/10 requirements',
    },
    {
      id: 'csrd',
      abbreviation: 'CSRD',
      description: 'European Standards',
      coverage: 73,
      requirements: '8/12 requirements',
    },
  ];

  return (
    <div className="space-y-4 bg-background border-2 rounded-lg border-border-main p-4">
      <SmartFramework frameworks={frameworksData} />
      <TabsView />
    </div>
  )
}
