'use client';

import React, { memo } from 'react';
import { FaArrowUp, FaCheck } from 'react-icons/fa';
import { FaX } from 'react-icons/fa6';
import { getRiskImpactNumber, getRiskLikelihoodNumber } from '../_components/utils/riskFormUtils';
import { useRiskStore } from '../store';

const RiskHeatmap = memo(function RiskHeatmap() {
  const selectedCellId = useRiskStore((s) => s.selectedCellId);
  const setSelectedCellId = useRiskStore((s) => s.setSelectedCellId);

  const handleCellClick = (id: string) => {
    setSelectedCellId(selectedCellId === id ? undefined : id);
  };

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

      <div className="relative">
        <HeatMapGrid />

        <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>← Lower Impact</span>
          <span>Higher Likelihood →</span>
        </div>
        <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Likelihood Decreases</span>
          <span>Impact Increases →</span>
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

const HeatMapGrid = () => {
  const risks = useRiskStore((s) => s.risks);
  const heatMapData: any[] = [];
  for (let likelihood = 5; likelihood >= 1; likelihood--) {
    for (let impact = 1; impact <= 5; impact++) {
      const score = likelihood * impact;
      const risksInCell = risks.filter(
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

  return (
    <div className="flex-1">
      <div className="grid grid-cols-5 gap-4">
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
                <div
                  key={`${likelihood}-${impact}`}
                  className={`
                    relative aspect-square w-40 h-28 mx-auto rounded-lg border-2 shadow-sm
                    flex flex-col items-center justify-center cursor-pointer 
                    transition-all duration-200 hover:shadow-md hover:scale-105
                    overflow-x-auto
                    ${riskLevel.color}
                  `}
                  title={`Likelihood: ${likelihood} | Impact: ${impact} | Score: ${score} | Risk Level: ${riskLevel.label} | ${cell?.count ?? 0} risk(s)`}
                >
                  {/* Risk count badge
                  {hasRisks && (
                    <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
                      {cell.count}
                    </div>
                  )} */}

                  {/* Score display */}
                  <div className={`text-3xl font-bold text-black mb-1`}>{score}</div>

                  {/* Risk level label */}
                  <div className={`text-sm font-semibold text-black mb-2`}>{riskLevel.label}</div>

                  {/* Risk level icon */}
                  <div className="flex items-center justify-center">
                    <span className={`text-lg font-bold text-black`}>{riskLevel.icon}</span>
                  </div>
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
