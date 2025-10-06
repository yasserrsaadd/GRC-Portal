import { AuditPlanForm } from "./AuditPlanForm";
import { AuditPlanHeader } from "./AuditPlanHeader";
import { AuditPlanHistory } from "./AuditPlanHistory";
import Engagements from "./engagements";
import QualityAssuranceSection from "./qualityAssurance";


export default function AuditPlanningPage() {
  return (
    <div className="p-6 space-y-6 bg-color-page min-h-screen">
      <AuditPlanHeader />
      <AuditPlanForm />
      <Engagements />
      <AuditPlanHistory />
      <QualityAssuranceSection />
    </div>
  );
}
