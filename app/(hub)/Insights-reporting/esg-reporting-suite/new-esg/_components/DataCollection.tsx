import DataHeder from "./DataHeder"
import ProgressBar from "./ProgressBar";
import TabsView from "./TabsView";
import { SmartFramework, type FrameworkCard } from './SmartFramework';

export default function DataCollection({percentComplete}: {percentComplete: number}) {
      const frameworksData: FrameworkCard[] = [
    {
      id: 'gri',
      name: 'Global Reporting Initiative',
      abbreviation: 'GRI',
      description: 'Universal Standards 2021',
      coverage: 92,
      requirements: '12/15 requirements',
    },
    {
      id: 'gcc',
      name: 'Greenhouse Gas Protocol',
      abbreviation: 'GCC',
      description: 'Unified ESG Metrics',
      coverage: 89,
      requirements: '24/29 requirements',
    },
    {
      id: 'issb-s1',
      name: 'International Sustainability Standards Board S1',
      abbreviation: 'ISSB S1',
      description: 'General Requirements',
      coverage: 78,
      requirements: '6/8 requirements',
    },
    {
      id: 'issb-s2',
      name: 'International Sustainability Standards Board S2',
      abbreviation: 'ISSB S2',
      description: 'Climate (incl. TCFD)',
      coverage: 85,
      requirements: '5/6 requirements',
    },
    {
      id: 'csrd',
      name: 'Corporate Sustainability Reporting Directive',
      abbreviation: 'CSRD',
      description: 'European Standards',
      coverage: 73,
      requirements: '8/12 requirements',
    },
    {
      id: 'sasb',
      name: 'Sustainability Accounting Standards Board',
      abbreviation: 'SASB',
      description: 'Industry-Specific',
      coverage: 71,
      requirements: '6/10 requirements',
    },
  ];

  return (
    <div className="space-y-4 bg-background border-2 rounded-lg border-border-main p-4">
      <DataHeder />
      <ProgressBar percentComplete={percentComplete} />
      <SmartFramework frameworks={frameworksData} />
      <TabsView />
    </div>
  )
}
