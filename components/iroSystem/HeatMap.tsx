import React from "react";
import { FaArrowUp } from "react-icons/fa";
import { FiArrowLeft } from "react-icons/fi";
import { IoArrowUp } from "react-icons/io5";
import { MdArrowDownward } from "react-icons/md";
import { RiArrowRightLine } from "react-icons/ri";


type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
type RiskAppetite = 'within' | 'review' | 'outside';
type RiskStatus = 'PENDING' | 'COMPLETE' | 'REVIEW';

interface Risk {
  id: string;
  event: string;
  likelihood: number;
  impact: number;
  score: number;
  level: RiskLevel;
  appetite: RiskAppetite;
  owner: string;
  dueDate: string;
  status: RiskStatus | string; // fallback for future types
}

interface HeatMapCell {
  likelihood: number;
  impact: number;
  score: number;
  count: number;
  riskIds: string[];
}

const HeatMap = () => {


  const risks: Risk[] = [
    {
      id: 'IM055',
      event: 'Supplier Labor Rights Violation',
      likelihood: 1,
      impact: 5,
      score: 5,
      level: 'MEDIUM',
      appetite: 'within',
      owner: 'Jane Doe; Compliance Manager',
      dueDate: '2025-11-15',
      status: 'PENDING'
    },
    {
      id: 'IM056',
      event: 'Unauthorized User Access Provisioning',
      likelihood: 3,
      impact: 5,
      score: 15,
      level: 'HIGH',
      appetite: 'review',
      owner: 'John Smith; IT Risk Manager',
      dueDate: '2025-11-20',
      status: 'PENDING'
    },
    {
      id: 'IM057',
      event: 'Carbon Emission Reporting Inaccuracy',
      likelihood: 5,
      impact: 5,
      score: 25,
      level: 'CRITICAL',
      appetite: 'outside',
      owner: 'Sarah Lee; Sustainability Lead',
      dueDate: '2025-12-01',
      status: 'PENDING'
    }
  ];


  // Calculate heat map data
  const heatMapData: HeatMapCell[] = [];
  for (let likelihood = 5; likelihood >= 1; likelihood--) {
    for (let impact = 1; impact <= 5; impact++) {
      const score = likelihood * impact;
      const risksInCell = risks.filter(r => r.likelihood === likelihood && r.impact === impact);
      heatMapData.push({
        likelihood,
        impact,
        score,
        count: risksInCell.length,
        riskIds: risksInCell.map(r => r.id)
      });
    }
  }


  const getCellColor = (score: number): string => {
    if (score <= 3) return 'bg-success-muted';
    if (score <= 6) return 'bg-warning-muted';
    if (score <= 12) return 'bg-warning-hover';
    return 'bg-danger-muted';
  };
  return (
    <div className="border-2 border-border-muted rounded-lg p-6 shadow-sm">
      <div className=" mb-6">
        <div className="mb-4">
          <h3 className="font-semibold text-lg text-primary">Risk Heat Map</h3>
          <p className="text-xs mt-1">Click on cells to filter risks by score range</p>
        </div>

        <div className="relative">

          <div className="flex items-start gap-4">
            {/* Heat Map Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-5 gap-4">

                {/* Grid rows */}
                {[5, 4, 3, 2, 1].map(likelihood => (
                  <React.Fragment key={likelihood}>
                    {[1, 2, 3, 4, 5].map(impact => {

                      const cell = heatMapData.find(d => d.likelihood === likelihood && d.impact === impact);
                      return (
                        <div
                        key={`${likelihood}-${impact}`}
                        className={`aspect-square w-36 h-36 mx-auto rounded ${getCellColor(cell?.score ?? 0)} flex flex-col items-center justify-center cursor-pointer transition-all`}
                        title={`Score: ${cell?.score ?? '-'} | ${cell?.count ?? 0} risk(s)`}
                      >
                        <div className="text-2xl font-bold">{cell?.score ?? 0}</div>
                        <div className="text-sm font-semibold mt-1">
                          {cell && cell.score <= 3 && 'Low'}
                          {cell && cell.score > 3 && cell.score <= 6 && 'Medium'}
                          {cell && cell.score > 6 && cell.score <= 12 && 'High'}
                          {cell && cell.score > 12 && 'Extreme'}
                        </div>
                        <div className="mt-1">
                          {cell && cell.score <= 6 && <span className="text-green-600 text-lg">✓</span>}
                          {cell && cell.score > 6 && cell.score <= 12 &&<FaArrowUp className="text-success" />}
                          {cell && cell.score > 12 && <span className="text-red-600 text-lg">✕</span>}
                        </div>
                      </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    <div className="flex justify-between items-center text-xs text-text-muted font-semibold px-1 mb-2 select-none" aria-hidden="true">
      <div className="flex items-center gap-1">
      <FiArrowLeft />
        Lower Impact
      </div>
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-1">
        <IoArrowUp /> Higher Likelihood
        </div>
        <div className="flex items-center gap-1">
          Likelihood Decreases
          <MdArrowDownward /> </div>
      </div>
      <div className="flex items-center gap-1">
        Impact Increases
        <RiArrowRightLine />
      </div>
    </div>
    </div>
  )
}

export default HeatMap