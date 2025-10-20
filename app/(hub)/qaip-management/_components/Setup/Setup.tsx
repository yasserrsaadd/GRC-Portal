import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StepTabValue } from '@/lib/types/qaip.types';
import Guide from '../common/Guide';
import CustomImport from './CustomImport';
import GIASAssessment from './GIASAssessment';
import PracticeAssessment from './PracticeAssessment';

interface SetupProps {
  onImportComplete?: () => void;
  onNewAssessment?: (assessmentType: 'gias' | 'uk-code') => void;
}

const tabs: { value: StepTabValue; label: { title: string; text: string } }[] = [
  {
    value: 'giasAssessment',
    label: {
      title: 'GIAS Assessment',
      text: '5 Domains → 15 Principles → 52 Standards',
    },
  },
  {
    value: 'practiceAssessment',
    label: {
      title: 'UK Code of Practice Assessment',
      text: '9 Outcomes → 37 Principles',
    },
  },
  {
    value: 'customImport',
    label: {
      title: 'Custom Import',
      text: 'Upload your own Excel/CSV framework',
    },
  },
];

function Setup({ onImportComplete, onNewAssessment }: SetupProps) {
  const tabComponents: Record<StepTabValue, React.ReactElement> = {
    giasAssessment: <GIASAssessment onNewAssessment={onNewAssessment} />,
    practiceAssessment: <PracticeAssessment onNewAssessment={onNewAssessment} />,
    customImport: <CustomImport onImportComplete={onImportComplete} />,
  };

  return (
    <div className="bg-white dark:bg-[#161616] p-4 rounded-md border border-subtle pb-30">
      <Guide />

      <div className="text-center mt-8">
        <h3 className="font-bold text-2xl">Choose a framework to get started quickly</h3>
      </div>

      <Tabs defaultValue="giasAssessment" className="w-full mt-8 px-8">
        <TabsList className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full h-full p-1 bg-white dark:bg-[#161616] text-muted">
          {tabs.map((tab, i) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="border-accent text-[18px] p-4 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] data-[state=active]:bg-[#E6F2F4] data-[state=active]:dark:bg-[#253133] data-[state=active]:text-accent data-[state=active]:border-accent data-[state=active]:shadow-none min-h-[120px] rounded-lg"
            >
              <div className="flex flex-col gap-3">
                <p className="text-accent whitespace-normal">{tab.label.title}</p>
                <p className="text-black dark:text-white text-[15px]  wrap-normal whitespace-normal">
                  {tab.label.text}
                </p>
              </div>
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
  );
}

export default Setup;
