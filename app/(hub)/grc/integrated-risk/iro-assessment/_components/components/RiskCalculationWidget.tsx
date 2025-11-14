import React from 'react';
import { Button } from '@/components/common';
import { LuCalculator, LuEye } from 'react-icons/lu';

/**
 * Live Risk Calculation Widget Component
 */
const RiskCalculationWidget: React.FC = () => {
  return (
    <div className="border border-border-strong rounded-lg p-4 shadow-sm space-y-7">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold flex items-center gap-1">
          <LuCalculator />
          Live Risk Calculation
        </h3>
        <Button className="flex items-center gap-2 text-xs text-primary hover:underline focus:outline-none">
          <LuEye /> Hide Metrics
        </Button>
      </div>
      
      <div className="flex gap-2">
        {/* Inherent Risk */}
        <div className="flex-1 bg-info/20 rounded-lg border border-border-strong px-5 py-3 flex flex-col justify-between min-w-[220px]">
          <span className="text-xs font-medium text-info mb-2">
            Inherent Risk (Before Controls)
          </span>
          <div className="flex items-center gap-4 justify-between">
            <div>
              <div className="text-3xl leading-tight font-bold text-info mb-1">9</div>
              <div className="text-[11px]">Likelihood (3) × Impact (3)</div>
            </div>
            <span className="text-info text-lg font-semibold">High</span>
          </div>
        </div>
        
        {/* Residual Risk */}
        <div className="flex-1 rounded-lg border border-border-strong bg-warning/20 px-5 py-3 flex flex-col justify-between min-w-[220px]">
          <span className="text-xs font-medium text-warning mb-2">
            Residual Risk (After Controls)
          </span>
          <div className="flex items-center gap-4 justify-between">
            <div>
              <div className="text-3xl leading-tight font-bold text-warning mb-1">5</div>
              <div className="text-[11px]">Control Effectiveness: 2/3</div>
            </div>
            <span className="text-warning text-lg font-semibold">Medium</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskCalculationWidget;
