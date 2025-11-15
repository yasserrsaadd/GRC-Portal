import { IRisk } from '@/lib/types/integrated-risk-iro.types';
import React from 'react';
import { HEAT_MAP_CONFIG } from '../constants/riskFormConstants';
import { getCellColor, getRiskImpactValue, getRiskLikelihoodValue } from '../utils/riskFormUtils';

export interface HeatMapCell {
  likelihood: number;
  impact: number;
  score: number;
  count: number;
  riskIds: string[];
}

interface HeatMapGridProps {
  risks: IRisk[];
}

/**
 * Generate heat map data from risks
 */
const generateHeatMapData = (risks: any): HeatMapCell[] => {
  const heatMapData: HeatMapCell[] = [];

  for (let likelihood = 5; likelihood >= 1; likelihood--) {
    for (let impact = 1; impact <= 5; impact++) {
      const score = likelihood * impact;
      const risksInCell = risks.filter((r: any) => {
        // Use helper functions to get numeric values from enums
        const riskLikelihoodValue = getRiskLikelihoodValue(r.riskLikelihood);
        const riskImpactValue = getRiskImpactValue(r.riskImpact);
        return riskLikelihoodValue === likelihood && riskImpactValue === impact;
      });

      heatMapData.push({
        likelihood,
        impact,
        score,
        count: risksInCell.length,
        riskIds: risksInCell.map((r: any) => r.id),
      });
    }
  }

  return heatMapData;
};

/**
 * Heat Map Grid Component
 */
const HeatMapGrid: React.FC<HeatMapGridProps> = ({ risks }) => {
  const heatMapData = generateHeatMapData(risks);

  return (
    <div className='w-full flex justify-center items-center'>
      <div className="flex items-start gap-4 max-w-fit shadow-sm border-2 border-border-muted rounded-xl p-3">
        <div className="flex-1">
          <h4 className="mb-2 font-semibold">5×5 Risk Matrix Reference</h4>
          <div className="grid grid-cols-5 gap-3 w-fit">
            {HEAT_MAP_CONFIG.LIKELIHOOD_RANGE.map((likelihood) => (
              <React.Fragment key={likelihood}>
                {HEAT_MAP_CONFIG.IMPACT_RANGE.map((impact) => {
                  const cell = heatMapData.find(
                    (d) => d.likelihood === likelihood && d.impact === impact,
                  );
                  return (
                    <div
                      key={`${likelihood}-${impact}`}
                      className={`aspect-square w-40 h-20 rounded-xl mx-auto border-2  ${getCellColor(cell?.score ?? 0)} flex flex-col items-center justify-center cursor-pointer transition-all`}
                      title={`Score: ${cell?.score ?? '-'} | ${cell?.count ?? 0} risk(s)`}
                    >
                      <div className="text-2xl font-semibold">{cell?.score ?? 0}</div>
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
          <div className="mt-4 text-center mb-2 text-muted-foreground font-medium">
            Current Selection: Likelihood 3 &times; Impact 3 = 9
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatMapGrid;
