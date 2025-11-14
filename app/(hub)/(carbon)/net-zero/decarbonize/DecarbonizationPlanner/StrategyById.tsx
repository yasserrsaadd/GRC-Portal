"use client";

import { useState } from 'react';
import { IoMdHome } from 'react-icons/io';
import { FaCheck } from "react-icons/fa";
import { useTranslation } from 'react-i18next';
import { BorderWithArrow } from '@/public/assets/icons';

const StrategyById: React.FC = () => {
  const { t } = useTranslation();

  const [activeStep, setActiveStep] = useState<number>(3);
  const [finishedSteps, setFinishedSteps] = useState<number[]>([2, 3]);

  return (
      <div className="grid lg:grid-cols-3 border-2 rounded-t-xl">
        <button
          onClick={() => {
            setActiveStep(1);
            setFinishedSteps([1]);
          }}
          className={`flex items-center gap-3 relative px-4 ${
            activeStep === 1 && "border-b-2 border-primary"
          } py-3`}
        >
          <div
            className={`flex items-center justify-center w-8 h-8 bg-bg-2 border-2 border-primary ${
              finishedSteps.includes(2) && "bg-primary"
            } rounded-full`}
          >
            {finishedSteps.includes(2) ? (
              <FaCheck color="white" size={13} />
            ) : (
              <span>01</span>
            )}
          </div>
          <h4 className={`font-bold ${activeStep === 1 ? "text-primary" : ""}`}>
            {t('Assessment')}
          </h4>
          <div className="absolute -right-3 h-full flex items-center">
            <BorderWithArrow />
          </div>
        </button>

        <button
          onClick={() => {
            setActiveStep(2);
            setFinishedSteps((prev) => [...prev, 2]);
          }}
          className={`flex items-center gap-3 relative px-4 py-3 ${
            activeStep === 2 && "border-primary border-b-2"
          }`}
        >
          <div
            className={`flex items-center justify-center w-8 h-8 bg-bg-2 border-2 ${
              activeStep === 2 && "border-primary"
            } ${finishedSteps.includes(3) && "bg-primary"} rounded-full`}
          >
            {finishedSteps.includes(3) ? (
              <FaCheck color="white" size={13} />
            ) : (
              <span>02</span>
            )}
          </div>
          <h4
            className={`font-bold ${
              activeStep === 2 ? "text-primary" : "text-text-subtle"
            }`}
          >
            {t('Strategies')}
          </h4>
          <div className="absolute -right-3 h-full flex items-center">
            <BorderWithArrow />
          </div>
        </button>

        <button
          onClick={() => {
            setActiveStep(3);
            setFinishedSteps((prev) => [...prev, 3]);
          }}
          className={`flex items-center gap-3 relative px-4 py-3 ${
            activeStep === 3 && "border-primary border-b-2"
          }`}
        >
          <div
            className={`flex items-center justify-center w-8 h-8 bg-bg-2 border-2 rounded-full ${
              activeStep === 3 && "border-primary"
            }`}
          >
            <span>03</span>
          </div>
          <h4
            className={`font-bold ${
              activeStep === 3 ? "text-primary" : "text-text-subtle"
            }`}
          >
            {t('Action Plan')}
          </h4>
        </button>
      </div>
  );
};

export default StrategyById;