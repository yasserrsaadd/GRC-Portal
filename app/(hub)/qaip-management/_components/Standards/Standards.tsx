import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Guide from '../common/Guide';
import { Trigger_Style } from '../common/QAStyles';
import GIASStandardsTable from './GIASStandardsTable';
import ProgressBar from './ProgressBar';
import StandardsBoard from './StandardsBoard';
import StandardsTable from './StandardsTable';
import UKCodeStandardsTable from './UKCodeStandardsTable';

type StandardsTabType = 'mapping' | 'gias' | 'uk-code';

interface StandardsProps {
  activeTab?: StandardsTabType;
  onTabChange?: (tab: StandardsTabType) => void;
}

function Standards({ activeTab = 'gias', onTabChange }: StandardsProps) {
  return (
    <div className="bg-white dark:bg-[#161616] p-4 border border-subtle rounded-md">
      <Guide title="Conformance Assessment" />
      <Tabs
        value={activeTab}
        onValueChange={(value) => onTabChange?.(value as StandardsTabType)}
        className="w-full mt-5"
      >
        <TabsList className="grid h-full w-full gap-5 grid-cols-2 border border-subtle p-2">
          <TabsTrigger value="gias" className={Trigger_Style}>
            GIAS Assessment
          </TabsTrigger>
          <TabsTrigger value="uk-code" className={Trigger_Style}>
            UK Code of Practice Assessment
          </TabsTrigger>
        </TabsList>

        {/* Mapping Standards Tab */}
        <TabsContent value="mapping">
          <StandardsBoard />
          <StandardsTable />
          <div className="max-w-[400px] mx-auto">
            <ProgressBar completed={30} total={52} />
          </div>
        </TabsContent>

        {/* GIAS Assessment Tab */}
        <TabsContent value="gias">
          <GIASStandardsTable />
        </TabsContent>

        {/* UK Code of Practice Assessment Tab */}
        <TabsContent value="uk-code">
          <UKCodeStandardsTable />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default Standards;
