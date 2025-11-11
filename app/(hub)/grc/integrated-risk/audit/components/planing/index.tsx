import { Button, Input } from "@/components/common";
import GlobalAccordion from "@/components/globalAccordion/GlobalAccordion";
import { SimpleModal } from "@/components/SimpleModal";
import { Checkbox } from "@/components/ui/checkbox";
import { Spinner } from "@/components/ui/spinner";
import Requests from "@/lib/api";
import type { Plan } from "@/lib/types/auditplanning.types";
import usePlanningStore from "@/store/audit/planningStore";
import useToggleStore from "@/store/sharedStore";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { BsStars } from "react-icons/bs";
import { FaRegCheckSquare } from "react-icons/fa";
import { FaCircleCheck } from "react-icons/fa6";
import { AuditPlanForm } from "./AuditPlanForm";
import CapacityPlanning from "./CapacityPlanning";
import AiPlanningInsight from "./engagements/aiPlanningInsight/AiPlanningInsight";
import EngagementsTable from "./engagements/EngagementsTable";


export default function AuditPlanningPage() {
  const { currentPlan, setCurrentPlan, setIsPlanNull } = usePlanningStore()
  const { isToggled } = useToggleStore()



  const [plans, setPlans] = useState<Array<Plan>>([]);

  const [loading, setLoading] = useState(false);

  const createNewPlan = () => {
    setCurrentPlan(
      {
        "name": "",
        "period": "",
        "summary": "",
        "objectives": "",
        "ftes": 0,
        "work_days_per_fte": 0,
        "hours_per_day": 0,
        "non_audit_percent": 0,
        "training_percent": 0,
        "admin_percent": 0,
        "planned_hours": 0,
        "utilization_percent": 0,
        "utilized_hours": 0,
        "total_available_hours": 0,
        "buffer_hours": 0,
        "owner": {name: '',id: ''},
        id: '',
      }
    );
  };

  const getPlans = async () => {
    setLoading(true);
    try {
      const res = await Requests.Audit.generalGet('plans');
      console.log("🚀 ~ getPlans ~ res:", res)
      if(res.plans.length > 0){
        setPlans(res.plans);
        setCurrentPlan(res.plans[0]);

      }else {
        setIsPlanNull();
        setCurrentPlan(
          {
            "name": "",
            "period": "",
            "summary": "",
            "objectives": "",
            "ftes": 0,
            "work_days_per_fte": 0,
            "hours_per_day": 0,
            "non_audit_percent": 0,
            "training_percent": 0,
            "admin_percent": 0,
            "planned_hours": 0,
            "utilization_percent": 0,
            "utilized_hours": 0,
            "total_available_hours": 0,
            "buffer_hours": 0,
            "owner": {name: '',id: ''},
            id: '',
        }
        );
      }
    } catch (er) {
      // addAlert({
      //   title: "An error occurred. Please try again." + er,
      //   type: "error",
      //   duration: 5000,
      // })
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPlans();
    // eslint-disable-next-line
  }, [isToggled]);




  return (
    <div className="py-6 space-y-6 bg-color-page min-h-screen">

      <div className="flex lg:flex-row flex-col gap-6 h-full">
        <div className="w-[20%] p-2 rounded-xl border-2 border-border-strong bg-bg-1">
          <h2 className="font-semibold text-lg mb-2">Plans</h2>

          <Input leftIcon={<Search size={19} />} placeholder="Search Plans..." type="search" />

          <div
            className="mt-4 max-h-[70vh] overflow-y-auto scrollbar scrollbar-[width:6px] scrollbar-thumb-rounded scrollbar-thumb-border-border-strong pr-2"
          >

            {
              loading && <Spinner />
            }

            <GlobalAccordion title={'Strategic Plans'}>
              <div className="space-y-2">
                {plans && plans?.map(plan => (
                  <Button
                    key={plan.id}
                    className={`${plan.id == currentPlan?.id ? 'bg-primary/10' : 'bg-section'} block w-full text-start p-2 rounded hover:bg-primary/10 cursor-pointer transition`}
                    onClick={() => setCurrentPlan(plan)}
                  >
                    {plan.name}
                  </Button>
                ))}
              </div>
            </GlobalAccordion>


          </div>
          <div
            className="mt-4 max-h-[70vh] overflow-y-auto scrollbar scrollbar-[width:6px] scrollbar-thumb-rounded scrollbar-thumb-border-border-strong pr-2"
          >

            <GlobalAccordion title={'Annual Plans'}>
              <div className="space-y-2">
                {plans && plans?.map(plan => (
                  <Button
                    key={plan.id}
                    className={`${plan.id == currentPlan?.id ? 'bg-primary/10' : 'bg-section'} block w-full text-start p-2 rounded hover:bg-primary/10 cursor-pointer transition`}
                    onClick={() => setCurrentPlan(plan)}
                  >
                    {plan.name}
                  </Button>
                ))}
              </div>

            </GlobalAccordion>
          </div>
        </div>


        <div className="w-full h-full px-2">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold">{currentPlan?.name}</h1>


            <div className="flex items-center gap-2">
              <SimpleModal leftIcon={<BsStars size={20} />} aiDesign buttonName={"AI Insights"}>
                <AiPlanningInsight />
              </SimpleModal>
              <Button className="bg-bg-1 border-2 border-border-muted">Duplicate Plan</Button>
              <Button onClick={createNewPlan} className="bg-bg-1 border-2 border-border-muted">New Plan</Button>

            </div>
          </div>


          <div className="flex flex-col gap-6 rounded-xl border-2 border-border-strong p-4 bg-bg-1">
            <AuditPlanForm />


            <CapacityPlanning />


            <EngagementsTable />


            <GlobalAccordion leftIcon={<FaRegCheckSquare size={20} />} withBorder="border-2 border-border-strong rounded-xl p-2 " title="Quality Control Checklist">
              <Checkbox />
              {[
                "Risk assessment methodology documented",
                "Stakeholder consultation completed",
                "Resource capacity validated",
                "IIA Standards alignment verified",
                "Audit universe coverage reviewed",
                "Audit Committee approval pending",
                "Board presentation scheduled"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm my-2">
                  <FaCircleCheck />
                  {item}
                </li>
              ))}

            </GlobalAccordion>

          </div>
        </div>


      </div>
    </div>
  );
}
