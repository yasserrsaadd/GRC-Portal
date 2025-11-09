import { Button } from '@/components/common';
import Guide from '../common/Guide';
import DomainPerformance from './DomainPerformance';
import OverallConformance from './OverallConformance';
import PriorityActions from './PriorityActions';
import QAIPIntelligence from './QAIPIntelligence';
import ReportHistory from './ReportHistory';

function Dashboard() {
  return (
    <div className="border border-border-muted bg-bg-light p-4 rounded-md">
      <Guide title="Conformance Intelligence" />
      <div className="mt-5 flex justify-end gap-2">
        <Button className="min-w-[130px] text-white bg-[#055091] hover:bg-[#055091]/90">
          Export
        </Button>
        <Button className=" bg-[#0F842C] text-white hover:bg-[#0F842C]/90">Update Status</Button>
      </div>

      <div className="mt-5 grid lg:grid-cols-2 gap-5">
        <OverallConformance />
        <PriorityActions />
        <DomainPerformance />
        <QAIPIntelligence />
      </div>
      <ReportHistory />
    </div>
  );
}

export default Dashboard;
