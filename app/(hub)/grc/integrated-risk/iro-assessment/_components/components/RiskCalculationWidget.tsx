import { Button } from '@/components/common';
import React, { useEffect, useState } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { LuCalculator, LuEye, LuEyeOff } from 'react-icons/lu';
import { useRiskStore } from '../../store';
import { IROAssessmentFormData } from '../riskFormSchema';
import { HeatMapGrid } from './HeatMapGrid';
/**
 * Live Risk Calculation Widget Component
 */
const RiskCalculationWidget: React.FC = () => {
  const [showMetrics, setShowMetrics] = useState(true);
  const { calcRisk} = useRiskStore();

  // inside component body:
  const { control } = useFormContext<IROAssessmentFormData>();

  const effectiveness = useWatch({
    control,
    name: 'assessment.controlEffectiveness',
    defaultValue: undefined, // optional
  });

  const getEffectivenessValue = (effectiveness: string | undefined): number => {
    switch (effectiveness) {
      case 'not-effective':
        return 0;
      case 'minimally-effective':
        return 0.25;
      case 'largely-effective':
        return 0.5;
      case 'effective':
        return 0.75;
      default:
        return 0;
    }
  }

  const riskData = [
    {
      id: 'inherent',
      title: 'Inherent Risk (Before Controls)',
      score: calcRisk,
      calculation: 'Likelihood (3) × Impact (3)',
      level: 'High',
      colorClass: 'info',
      bgClass: 'bg-info/15',
      borderClass: 'border-2 border-info/50',
    },
    {
      id: 'residual',
      title: 'Residual Risk (After Controls)',
      score: calcRisk * (1 - getEffectivenessValue(effectiveness)),
      calculation: 'Control Effectiveness: 2/3',
      level: 'Medium',
      colorClass: 'warning',
      bgClass: 'bg-warning/15',
      borderClass: 'border-2 border-warning/50',
    },
  ];

  const toggleMetrics = () => {
    setShowMetrics(!showMetrics);
  };

  return (
    <div className="border border-border rounded-lg p-4 shadow-sm space-y-7">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold flex items-center gap-1">
          <LuCalculator />
          Live Risk Calculation
        </h3>
        <Button
          type="button"
          onClick={toggleMetrics}
          className="flex items-center gap-2 text-xs text-primary hover:underline focus:outline-none"
        >
          {showMetrics ? <LuEye /> : <LuEyeOff />} {showMetrics ? 'Hide Metrics' : 'Show Metrics'}
        </Button>
      </div>

      <div className="flex gap-2 flex-col lg:flex-row">
        {riskData.map((risk) => (
          <div
            key={risk.id}
            className={`flex-1 ${risk.bgClass} rounded-lg border ${risk.borderClass} px-5 py-3 flex flex-col justify-between min-w-[220px]`}
          >
            <span className={`text-xs font-medium text-${risk.colorClass} mb-2`}>{risk.title}</span>
            <div className="flex items-center gap-4 justify-between">
              <div>
                <div className={`text-3xl leading-tight font-bold text-${risk.colorClass} mb-1`}>
                  {risk.score}
                </div>
                <div className="text-[11px]">{risk.calculation}</div>
              </div>
              <span className={`text-${risk.colorClass} text-lg font-semibold`}>{risk.level}</span>
            </div>
          </div>
        ))}
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          showMetrics ? 'h-auto opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {/* Heat Map Grid */}
        <HeatMapGrid />
      </div>
    </div>
  );
};

export default RiskCalculationWidget;
