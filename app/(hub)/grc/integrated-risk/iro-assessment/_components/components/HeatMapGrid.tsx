import React, { useEffect, useState } from 'react';
import { useRiskStore } from '../../store';

// Risk severity configuration
const RISK_LEVELS = {
  LOW: {
    min: 0,
    max: 4,
    // label: 'Low',
    color: 'bg-warning/20 border-warning/30',
    // icon: <FaCheck className="text-success" />,
  },
  MEDIUM: {
    min: 5,
    max: 9,
    // label: 'Medium',
    color: 'bg-warning/40 border-warning/50',
    // icon: <FaCheck className="text-success" />,
  },
  HIGH: {
    min: 10,
    max: 14,
    // label: 'High',
    color: 'bg-info/20 border-info/50',
    // icon: <FaArrowUp className="text-success" />,
  },
  CRITICAL: {
    min: 15,
    max: Infinity,
    // label: 'Critical',
    color: 'bg-danger/20 border-danger/50',
    // icon: <FaX className="text-danger" />,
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
  const [activeCell, setActiveCell] = useState<number | null>(null);
  const { setCalcRisk } = useRiskStore();
  const heatMapData: any[] = [];
  for (let likelihood = 5; likelihood >= 1; likelihood--) {
    for (let impact = 1; impact <= 5; impact++) {
      const score = likelihood * impact;
      heatMapData.push({
        likelihood,
        impact,
        score,
      });
    }
  }

  const handleCellClick = (score: number) => {
    const next = activeCell === score ? null : score;
    setActiveCell(next);
    if (next) {
      setCalcRisk(next);
    }else{
      setCalcRisk(0);
    }
  };

  useEffect(() => {
    if (!activeCell) {
      setCalcRisk(0);
    }
  }, []);

  return (
    <div className="flex justify-center items-center w-full px-2 sm:px-4">
  <div className="flex flex-col items-center shadow-md rounded-md p-3 sm:p-5 mb-3 w-full max-w-7xl">
    <div className="text-start w-full">
      <h1 className="text-base sm:text-lg font-semibold mb-2">5×5 Risk Matrix Reference</h1>
    </div>
    <div className="grid grid-cols-5 gap-2 sm:gap-3 md:gap-4 w-full">
      {/* Grid rows */}
      {[5, 4, 3, 2, 1].map((likelihood) => (
        <React.Fragment key={likelihood}>
          {[1, 2, 3, 4, 5].map((impact) => {
            const cell = heatMapData.find(
              (d) => d.likelihood === likelihood && d.impact === impact,
            );

            const score = cell?.score ?? 0;
            const riskLevel = getRiskLevel(score);

            return (
              <button
                onClick={() => handleCellClick(cell?.score)}
                type="button"
                key={`${likelihood}-${impact}`}
                className={`
                  relative aspect-square w-full lg:h-24 lg:w-40 rounded-md sm:rounded-lg border-2 shadow-sm
                  flex flex-col items-center justify-center cursor-pointer 
                  transition-all duration-200 hover:shadow-md hover:scale-105
                  min-h-[50px] sm:min-h-[70px] md:min-h-[80px]
                  ${riskLevel.color} ${activeCell === score ? '!border-primary border-4' : ''}
                `}
                title={`Likelihood: ${likelihood} | Impact: ${impact} | Score: ${score} | ${cell?.count ?? 0} risk(s)`}
              >
                {/* Score display */}
                <div className="text-lg sm:text-xl md:text-2xl font-semibold text-black">
                  {score}
                </div>

                {/* Risk level label */}
                {/* <div className={`text-sm font-semibold text-black mb-2`}>{riskLevel.label}</div> */}

                {/* Risk level icon */}
                {/* <div className="flex items-center justify-center">
                  <span className={`text-lg font-bold text-black`}>{riskLevel.icon}</span>
                </div> */}
              </button>
            );
          })}
        </React.Fragment>
      ))}
    </div>
    <p className="mt-2 text-xs sm:text-sm text-muted-foreground text-center">
      Current Selection: Likelihood 3 × Impact 3 = 9
    </p>
  </div>
</div>
  );
};
