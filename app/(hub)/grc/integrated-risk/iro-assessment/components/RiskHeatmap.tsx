'use client';

import React, { memo, useEffect, useState } from 'react';
import { FaArrowDown, FaArrowLeft, FaArrowRight, FaArrowUp, FaCheck } from 'react-icons/fa';
import { FaX } from 'react-icons/fa6';
import { getRiskImpactNumber, getRiskLikelihoodNumber } from '../_components/utils/riskFormUtils';
import { useRiskStore } from '../store';

const RiskHeatmap = memo(function RiskHeatmap() {
  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-primary">Risk Heat Map</p>
          <p className="text-xs text-muted-foreground">
            Click on cells to filter risks by score range.
          </p>
        </div>
        <p className="text-[11px] text-muted-foreground">Likelihood (1–5) × Impact (1–5)</p>
      </div>
      <HeatMapGrid />

      <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
        <div className="flex items-center gap-1">
          <FaArrowLeft /> <span>Lower Impact</span>
        </div>

        <div>
          <span className="flex items-center gap-1">
            <FaArrowUp />
            <span>Likelihood Increases </span>
          </span>
          <span className="flex items-center gap-1">
            <FaArrowDown />
            <span>Likelihood Decreases</span>
          </span>
        </div>

        <div className="flex items-center gap-1">
          <span>Impact Increases</span> <FaArrowRight />
        </div>
      </div>
    </div>
  );
});

export default RiskHeatmap;
// Risk severity configuration
const RISK_LEVELS = {
  LOW: {
    min: 0,
    max: 4,
    label: 'Low',
    color: 'bg-warning/20 border-warning/30',
    icon: <FaCheck className="text-success" />,
  },
  MEDIUM: {
    min: 5,
    max: 9,
    label: 'Medium',
    color: 'bg-warning/40 border-warning/50',
    icon: <FaCheck className="text-success" />,
  },
  HIGH: {
    min: 10,
    max: 14,
    label: 'High',
    color: 'bg-info/20 border-info/50',
    icon: <FaArrowUp className="text-success" />,
  },
  CRITICAL: {
    min: 15,
    max: Infinity,
    label: 'Critical',
    color: 'bg-danger/20 border-danger/50',
    icon: <FaX className="text-danger" />,
  },
} as const;

// Dynamic risk assessment functions
const getRiskLevel = (score: number) => {
  if (score < RISK_LEVELS.LOW.max + 1) return RISK_LEVELS.LOW;
  if (score <= RISK_LEVELS.MEDIUM.max) return RISK_LEVELS.MEDIUM;
  if (score <= RISK_LEVELS.HIGH.max) return RISK_LEVELS.HIGH;
  return RISK_LEVELS.CRITICAL;
};

export const HeatMapGrid = () => {
  const { getRisks,allRisks ,getAllRisks,page,setCurrentFilter} = useRiskStore();
  useEffect(() => {
    getRisks();
    console.log(allRisks);
  }, []);
  const [activeCell, setActiveCell] = useState<number | null>(null);
  const heatMapData: any[] = [];
  for (let likelihood = 5; likelihood >= 1; likelihood--) {
    for (let impact = 1; impact <= 5; impact++) {
      const score = likelihood * impact;
      const risksInCell = allRisks.filter(
        (r) =>
          getRiskLikelihoodNumber(r.riskLikelihood) === likelihood &&
          getRiskImpactNumber(r.riskImpact) === impact,
      );
      heatMapData.push({
        likelihood,
        impact,
        score,
        count: risksInCell.length,
        riskIds: risksInCell.map((r) => r.id),
      });
    }
  }

const handleCellClick = (score: number) => {
  const next = activeCell === score ? null : score;
  setActiveCell(next);

  if (next) {
    setCurrentFilter(`riskScore=${next}`);
    getAllRisks(`page=1&riskScore=${next}`);
  } else {
    setCurrentFilter('');
    getAllRisks(`page=1`);
  }
};
return (
  <div className="flex-1 w-full">
    <div className="grid grid-cols-5 gap-2 sm:gap-3 md:gap-4 min-w-fit mx-auto w-full max-w-7xl px-2 sm:px-4">
      {/* Grid rows */}
      {[5, 4, 3, 2, 1].map((likelihood) => (
        <React.Fragment key={likelihood}>
          {[1, 2, 3, 4, 5].map((impact) => {
            const cell = heatMapData.find(
              (d) => d.likelihood === likelihood && d.impact === impact,
            );

            const score = cell?.score ?? 0;
            const riskLevel = getRiskLevel(score);
            const hasRisks = (cell?.count ?? 0) > 0;

            return (
              <button
                onClick={() => handleCellClick(cell?.score)}
                key={`${likelihood}-${impact}`}
                className={`
                  relative aspect-square w-full lg:h-28 lg:w-40 rounded-md sm:rounded-lg border-2 shadow-sm
                  flex flex-col items-center justify-center cursor-pointer 
                  transition-all duration-200 hover:shadow-md hover:scale-105
                  min-h-[60px] sm:min-h-[80px] md:min-h-[100px] lg:min-h-[112px]
                  ${riskLevel.color} ${activeCell === score ? '!border-primary border-4' : ''}
                `}
                title={`Likelihood: ${likelihood} | Impact: ${impact} | Score: ${score} | Risk Level: ${riskLevel.label} | ${cell?.count ?? 0} risk(s)`}
              >
                {hasRisks && (
                  <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-primary text-white text-xs rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center font-bold">
                    {cell.count}
                  </div>
                )}

                {/* Score display */}
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-0.5 sm:mb-1 max-sm:font-normal max-sm:text-sm">
                  {score}
                </div>

                {/* Risk level label */}
                <div className="text-xs sm:text-sm font-semibold text-black mb-1 sm:mb-2 px-1 text-center max-sm:font-normal max-sm:text-sm">
                  {riskLevel.label}
                </div>

                {/* Risk level icon */}
                <div className="flex items-center justify-center">
                  <span className="text-base sm:text-lg font-bold text-black max-sm:font-normal max-sm:text-sm">
                    {riskLevel.icon}
                  </span>
                </div>
              </button>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  </div>
);
};
