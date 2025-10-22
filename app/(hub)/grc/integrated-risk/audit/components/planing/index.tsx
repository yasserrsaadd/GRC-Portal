import { Button, Input } from "@/components/common";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";
import { AIIcon } from "@/public/assets/icons";
import usePlanningStore from "@/store/audit/planningStore";
import { useEffect, useState } from "react";
import { AuditPlanForm } from "./AuditPlanForm";
import CapacityPlanning from "./CapacityPlanning";


import { Plan } from "@/lib/types/auditplanning.types";
import { Search } from "lucide-react";
import EngagementsTable from "./engagements/EngagementsTable";


export default function AuditPlanningPage() {
  const { addAlert } = useAlert();
  const {currentPlan,setCurrentPlan} = usePlanningStore()


  const [plans, setPlans] = useState<Array<Plan>>([]);

  const [loading, setLoading] = useState(false);

  const getUsers = async () => {
    setLoading(true);
    try {
      const res = await Requests.Audit.generalGet('plans');
      setPlans(res.plans);
      setCurrentPlan(res.plans[0]);
    } catch (er) {
      addAlert({
        title: "An error occurred. Please try again." + er,
        type: "error",
        duration: 5000,
      })
    } finally {
      setLoading(false);
    }
  };

  // INSERT_YOUR_CODE

  useEffect(() => {
    getUsers();
    // eslint-disable-next-line
  }, []);




  return (
    <div className="p-6 space-y-6 bg-color-page min-h-screen">
      {/* 
      <AuditPlanForm />
      <Engagements />
      <AuditPlanHistory />
      <QualityAssuranceSection /> */}

      
      <div className="flex lg:flex-row flex-col gap-6 h-full">
        <div className="w-[20%] p-2 border-r-2 border-border-strong">
          <h2 className="font-semibold text-lg mb-2">Plans</h2>

          <Input leftIcon={<Search size={19} />} placeholder="Search Plans..." type="search"/>

          <div
            className="mt-4 h-[70vh] overflow-y-auto scrollbar scrollbar-[width:6px] scrollbar-thumb-rounded scrollbar-thumb-border-border-strong pr-2"
          >

            {
        loading && <LoadingSpinner />
      }

            <div className="space-y-2">
              { plans && plans?.map(plan => (
                <Button
                  key={plan.id}
                  className={`${plan.id == currentPlan?.id ? 'bg-primary/10' : 'bg-section'} block w-full text-start p-2 rounded hover:bg-primary/10 cursor-pointer transition`}
                  onClick={() => setCurrentPlan(plan)}
                >
                  {plan.name}
                </Button>
              ))}
            </div>
          </div>
        </div>


        <div className="w-full h-full">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold">{currentPlan?.name}</h1>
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
