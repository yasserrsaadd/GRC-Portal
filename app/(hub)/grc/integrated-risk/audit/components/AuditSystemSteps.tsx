"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiCheckCircle, FiClipboard, FiSearch, FiRefreshCcw } from "react-icons/fi";
import dynamic from "next/dynamic";

const AuditPlanningPage = dynamic(() => import("./planing"), { ssr: false });
const ControlsEvaluationForm = dynamic(() => import("./evaluation/ControlsEvaluationForm"), { ssr: false });
const Findings = dynamic(() => import("./findings"), { ssr: false });
const Followup = dynamic(() => import("./followup"), { ssr: false });

const steps = [
  { title: "Audit Planning", icon: <FiCheckCircle className="h-6 w-6" /> },
  { title: "Controls Evaluation", icon: <FiClipboard className="h-6 w-6" /> },
  { title: "Findings", icon: <FiSearch className="h-6 w-6" /> },
  { title: "Follow-Up Management", icon: <FiRefreshCcw className="h-6 w-6" /> },
];

function StepContent({ stepIndex }: { stepIndex: number }) {
  switch (stepIndex) {
    case 0:
      return <AuditPlanningPage />;
    case 1:
      return <ControlsEvaluationForm />;
    case 2:
      return <Findings />;
    case 3:
      return <Followup />;
    default:
      return <AuditPlanningPage />;
  }
}

export default function AuditSystemSteps() {
  const [activeStep, setActiveStep] = useState(0);
  const progress = [10, 10, 10, 10];

  return (
    <div className="w-full flex flex-col items-center bg-color-primary p-0">
      <div className="flex w-full justify-between gap-4 overflow-x-auto">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center w-full md:flex-1 relative">
            <button
              type="button"
              onClick={() => setActiveStep(index)}
              className={`relative border-[#07838f] cursor-pointer flex items-center gap-3 rounded-xl px-5 py-3 shadow-sm border w-full text-left
                ${
                  activeStep === index
                    ? "bg-color-section"
                    : "border border-color-default bg-color-page"
                }
                focus:outline-color-default`}
            >
              {activeStep === index && (
                <motion.div
                  layoutId="active-border"
                  className="absolute inset-0 border-l-8 border-[#07838f] rounded-l-xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full z-10
                  ${
                    activeStep === index
                      ? "bg-color-page text-color-primary"
                      : "bg-color-section text-[#07838f]"
                  }`}
              >
                {step.icon}
              </div>
              <span
                className={`font-medium whitespace-nowrap z-10 text-[#07838f]
                  ${
                    activeStep === index
                      ? "text-color-primary"
                      : "text-color-secondery"
                  }`}
              >
                {step.title}
              </span>
            </button>

            <div className="relative w-full mt-3">
              <div className="h-2 w-full bg-color-section rounded-full"></div>
              <motion.div
                initial={false}
                animate={{ width: `${progress[index]}%` }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="h-2 rounded-full absolute top-0 left-0 bg-color-primary"
              />
            </div>
          </div>
        ))}
      </div>

      <motion.div
        key={activeStep}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full mt-8 rounded-xl"
      >
        <StepContent stepIndex={activeStep} />
      </motion.div>
    </div>
  );
}
