import { Button } from '@/components/common';
import Guide from '../common/Guide';
import DomainPerformance from './DomainPerformance';
import OverallConformance from './OverallConformance';
import PriorityActions from './PriorityActions';
import QAIPIntelligence from './QAIPIntelligence';
import ReportHistory from './ReportHistory';

function Dashboard() {
  return (
    <div className="border border-border bg-bg-light p-4 rounded-md">
      <Guide title="Conformance Intelligence" />
      <div className="mt-5 flex justify-end gap-2">
        <Button className="min-w-[130px] text-white bg-blue-900 hover:bg-blue-800">Export</Button>
        <Button className=" bg-green-800 text-white hover:bg-green-700">Update Status</Button>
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
