"use client";

import { useState } from "react";
import { BorderWithArrow } from "@/public/assets/icons";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

import PlannerAssessment from "./PlannerAssessment";
import PlannerStrategies from "./PlannerStrategies";
import ActionPlan from "./ActionPlan";
import Requests from "@/lib/api/index";

interface Task {
  id: string | number;
  status: "COMPLETED" | "IN_PROGRESS";
  description: string;
}

interface Strategy {
  id: string | number;
  status: string;
  title: string;
  name?: string;
  priority: string;
  impact: number | string;
  impact_unit: string;
  estimated_cost: number | string;
  estimated_cost_currency: string;
  payback_period: number | string;
  payback_period_unit: string;
  timeline: string;
  tasks: Task[];
}

const DecarbonizationPlanner: React.FC = () => {
  const { t } = useTranslation();
  const [activeStep, setActiveStep] = useState<number>(1);
  const [finishedSteps, setFinishedSteps] = useState<number[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [clickedStrategy, setClickedStrategy] = useState<Strategy | null>(null);

  async function generateStrategies(): Promise<void> {
    setLoading(true);
    try {
      const res = await Requests.S2.post(
        "/decarbonize/strategy-planner/strategies/generate"
      );
      setActiveStep(2);
      setFinishedSteps((prev) => [...prev, 2]);
    } catch (error) {
      alert("Error generating strategies. Please try again.");
    }
    setLoading(false);
  }

  const showClickedStrategy = (params: Strategy | null): void => {
    setClickedStrategy(params);
  };

  return (
    <div>
      <div className="grid lg:grid-cols-3 border border-border-subtle bg-bg-2 rounded-t-xl">
        <Button
          variant="ghost"
          onClick={() => {
            setActiveStep(1);
            setFinishedSteps([1]);
            setClickedStrategy(null);
          }}
          className={`flex items-center justify-start gap-3 relative px-4 rounded-none h-auto ${
            activeStep === 1 && "border-b-3 border-primary"
          } py-3`}
        >
          <div
            className={`flex items-center justify-center w-8 h-8 bg-bg-2 border-2 border-primary ${
              finishedSteps.includes(2) && "bg-primary"
            } rounded-full`}
          >
            {finishedSteps.includes(2) ? (
              <Check className="w-3 h-3 text-white" />
            ) : (
              <span className={"text-primary"}>01</span>
            )}
          </div>
          <h4 className={`font-semibold font-en-body ${activeStep === 1 ? "text-primary text-lg" : "text-lg"}`}>
            {t("Assessment")}
          </h4>
          <div className="absolute -right-3 h-full flex items-center">
            <BorderWithArrow />
          </div>
        </Button>

        <Button
          variant="ghost"
          onClick={() => {
            setActiveStep(2);
            setFinishedSteps((prev) => [...prev, 2]);
            setClickedStrategy(null);
          }}
          className={`flex items-center justify-start gap-3 relative px-4 rounded-none h-auto ${
            activeStep === 2 && "border-b-3 border-primary"
          } py-3`}
        >
          <div
            className={`flex items-center justify-center w-8 h-8 bg-bg-2 border-2 ${
              activeStep === 2 && "border-primary"
            } ${finishedSteps.includes(3) && "bg-primary border-primary"} rounded-full`}
          >
            {finishedSteps.includes(3) ? (
              <Check className="w-3 h-3 text-white" />
            ) : (
              <span className={`${finishedSteps.includes(2) ? "text-primary" : "text-text-muted"}`}>02</span>
            )}
          </div>
          <h4
            className={`font-semibold font-en-body ${
              activeStep === 2 ? "text-primary text-lg" : "text-lg text-text-muted"
            }`}
          >
            {t("Strategies")}
          </h4>
          <div className="absolute -right-3 h-full flex items-center">
            <BorderWithArrow />
          </div>
        </Button>

        <Button
          variant="ghost"
          onClick={() => {
            setActiveStep(3);
            setFinishedSteps((prev) => [...prev, 3]);
            setClickedStrategy(null);
          }}
          className={`flex items-center justify-start gap-3 relative px-4 rounded-none h-auto ${
            activeStep === 3 && "border-b-3 border-primary"
          } py-3`}
        >
          <div
            className={`flex items-center justify-center w-8 h-8 bg-bg-2 border-2 rounded-full ${
              activeStep === 3 && "border-primary"
            }`}
          >
            <span className={`${finishedSteps.includes(3) ? "text-primary" : "text-text-muted"}`}>03</span>
          </div>
          <h4
            className={`font-semibold font-en-body ${
              activeStep === 3 ? "text-primary text-lg" : "text-lg text-text-muted"
            }`}
          >
            {t("Action Plan")}
          </h4>
        </Button>
      </div>

      <PlannerAssessment
        aiLoading={loading}
        generateStrategies={generateStrategies}
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        setFinishedSteps={setFinishedSteps}
      />

      <PlannerStrategies
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        setFinishedSteps={setFinishedSteps}
      />

      <ActionPlan
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        clickedStrategy={clickedStrategy}
        showClickedStrategy={showClickedStrategy}
      />
    </div>
  );
};

export default DecarbonizationPlanner;