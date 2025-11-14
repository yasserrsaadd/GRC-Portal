import React from 'react';
import { IRisk, getRiskImpactValue, getRiskLikelihoodValue } from '@/lib/types/integrated-risk-iro.types';
import { getCellColor } from '../utils/riskFormUtils';
import { HEAT_MAP_CONFIG } from '../constants/riskFormConstants';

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
const generateHeatMapData = (risks: IRisk[]): HeatMapCell[] => {
  const heatMapData: HeatMapCell[] = [];
  
  for (let likelihood = 5; likelihood >= 1; likelihood--) {
    for (let impact = 1; impact <= 5; impact++) {
      const score = likelihood * impact;
      const risksInCell = risks.filter((r) => {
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
        riskIds: risksInCell.map((r) => r.id),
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
    <div className="flex items-start gap-4 shadow-lg border-2 border-border-muted rounded-xl p-3">
      <div className="flex-1">
        <h4 className="font-semibold text-xl mb-2">5×5 Risk Matrix Reference</h4>
        <div className="grid grid-cols-5 gap-3">
          {HEAT_MAP_CONFIG.LIKELIHOOD_RANGE.map((likelihood) => (
            <React.Fragment key={likelihood}>
              {HEAT_MAP_CONFIG.IMPACT_RANGE.map((impact) => {
                const cell = heatMapData.find(
                  (d) => d.likelihood === likelihood && d.impact === impact,
                );
                return (
                  <div
                    key={`${likelihood}-${impact}`}
                    className={`aspect-square w-40 h-36 mx-auto rounded ${getCellColor(cell?.score ?? 0)} flex flex-col items-center justify-center cursor-pointer transition-all`}
                    title={`Score: ${cell?.score ?? '-'} | ${cell?.count ?? 0} risk(s)`}
                  >
                    <div className="text-2xl font-bold">{cell?.score ?? 0}</div>
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
        <div className="mt-4 text-center mb-2 text-lg text-text-muted font-medium">
          Current Selection: Likelihood 3 &times; Impact 3 = 9
        </div>
      </div>
    </div>
  );
};

export default HeatMapGrid;
