"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, ClipboardList, Search, RefreshCcw } from "lucide-react";

const steps = [
  { title: "Audit Planning", icon: <CheckCircle className="h-6 w-6" /> },
  { title: "Controls Evaluation", icon: <ClipboardList className="h-6 w-6" /> },
  { title: "Findings", icon: <Search className="h-6 w-6" /> },
  { title: "Follow-Up Management", icon: <RefreshCcw className="h-6 w-6" /> },
];

function StepContent({ stepIndex }: { stepIndex: number }) {
  switch (stepIndex) {
    case 0:
      return <div className="p-6">🔍 Content of Audit Planning</div>;
    case 1:
      return <div className="p-6">📋 Content of Controls Evaluation</div>;
    case 2:
      return <div className="p-6">✅ Content of Findings</div>;
    case 3:
      return <div className="p-6">🔄 Content of Follow-Up Management</div>;
    default:
      return <div className="p-6">Select a step</div>;
  }
}

export default function AuditSystemSteps() {
  const [activeStep, setActiveStep] = useState(0);

  const [progress] = useState([10, 10, 10, 10]);

  return (
    <div className="w-full flex flex-col items-center bg-white p-6">
      {/* Steps Navbar */}
      <div className="flex w-full max-w-6xl justify-between gap-4">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex flex-col items-center w-full relative"
          >
            <button
              type="button"
              onClick={() => setActiveStep(index)}
              className={`relative border-brand-600 cursor-pointer flex items-center gap-3 rounded-xl px-5 py-3 shadow-sm border w-full text-left
                ${
                  activeStep === index
                    ? "bg-brand-50"
                    : "border border-gray-200 bg-transparent"
                }
                focus:outline-brand-600`}
            >
              {/* Left Border Highlight */}
              {activeStep === index && (
                <motion.div
                  layoutId="active-border"
                  className="absolute inset-0 border-l-6 border-brand-600 rounded-l-xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full z-10
                  ${
                    activeStep === index
                      ? "bg-brand-600 text-white"
                      : "bg-gray-100 text-brand-600"
                  }`}
              >
                {step.icon}
              </div>
              <span
                className={`font-medium whitespace-nowrap z-10
                  ${
                    activeStep === index
                      ? "text-brand-800"
                      : "text-gray-700"
                  }`}
              >
                {step.title}
              </span>
            </button>

            <div className="relative w-full mt-3">
              <div className="h-2 w-full bg-gray-200 rounded-full"></div>
              <motion.div
                initial={false}
                animate={{ width: `${progress[index]}%` }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="h-2 rounded-full absolute top-0 left-0 bg-brand-600"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <motion.div
        key={activeStep}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-6xl mt-8 border rounded-xl shadow-sm"
      >
        <StepContent stepIndex={activeStep} />
      </motion.div>
    </div>
  );
}
