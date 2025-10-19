import { Button } from "@/components/common";
import { AIIcon } from "@/public/assets/icons";
import { AuditPlanForm } from "./AuditPlanForm";
import CapacityPlanning from "./CapacityPlanning";
import { EngagementsTable } from "./engagements/EngagementsTable";


const plans = [
  { id: 1, name: "FY24-25 Risk Audit Plan" },
  { id: 2, name: "Ad Hoc Limited Reviews" },
];



export default function AuditPlanningPage() {
  return (
    <div className="p-6 space-y-6 bg-color-page min-h-screen">
      {/* 
      <AuditPlanForm />
      <Engagements />
      <AuditPlanHistory />
      <QualityAssuranceSection /> */}

      <div className="flex lg:flex-row flex-col gap-6 h-full">
        <div className="w-[20%] p-2 border-r-2 border-border-strong">
          <div>
            <h2 className="font-semibold text-lg mb-2">Audit Plans</h2>
            <ul className="space-y-2">
              {plans.map(plan => (
                <li
                  key={plan.id}
                  className="p-2 bg-section rounded hover:bg-primary/10 cursor-pointer transition"
                  // onClick={() => setSelected(plan)}
                >
                  {plan.name}
                </li>
              ))}
            </ul>
          </div>
        </div>


        <div className="w-full h-full">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold">{'selectedPlan'}</h1>
            <div className="flex items-center gap-2">
              <a href="/grc/integrated-risk/ai-planning-insight" target="_blank" className="p-2 rounded-lg flex items-center gap-2 bg-primary"
              // onClick={()=>setInsightsOpen(true)}
              >
                <AIIcon className="h-4 w-4" />AI Insights
              </a>
              <Button className="bg-primary"
              // onClick={()=>setDupPlanOpen(true)}
              >Duplicate Plan</Button>
              <div className="text-sm">Planned Time (hrs): <span className="font-semibold">{'totalPlannedHours'}</span></div>
            </div>
          </div>
      <AuditPlanForm />
      <CapacityPlanning />
      <EngagementsTable />
        </div>


      </div>
    </div>
  );
}
