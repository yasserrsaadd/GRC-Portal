import RiskIdentificationForm from "@/components/auditSystem/tableactions/planning/RiskIdentificationForm"
import { Button } from "@/components/common"
import GlobalAccordion from "@/components/globalAccordion/GlobalAccordion"
import { Badge } from "@/components/ui/badge"
import React from "react"
import { AiOutlineSave } from "react-icons/ai"
import { BiHistory } from "react-icons/bi"
import { IoIosInformationCircleOutline } from "react-icons/io"
import { LuCalculator, LuEye } from "react-icons/lu"


type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
type RiskAppetite = 'within' | 'review' | 'outside';
type RiskStatus = 'PENDING' | 'COMPLETE' | 'REVIEW';


interface HeatMapCell {
  likelihood: number;
  impact: number;
  score: number;
  count: number;
  riskIds: string[];
}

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

const AddRiskForm = () => {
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
    <div className="border-2 border-border-strong rounded-xl shadow-sm p-4">

      <div className="flex items-center justify-between mb-6 mt-2">
        <h2 className="text-sm font-semibold">
          Impact, Risk & Opportunity (IRO) Assessment
        </h2>
        <div className="flex gap-2 items-center">
          <Button
            type="button"
            className="flex items-center gap-1 border border-border-strong shadow-sm rounded px-3 py-1.5 text-sm text-text-muted hover:bg-bg-2 transition"
          ><BiHistory size={19} />
            View Change History
          </Button>
          <Button
            type="submit"
            className="flex items-center gap-2 bg-primary text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-primary/90 transition"
          >
            <AiOutlineSave size={19} />

            Save
          </Button>
        </div>
      </div>

      {/* Live Risk Calculation Widget */}
      <div className="mb-8 border border-border-strong rounded-lg p-4 shadow-sm space-y-7">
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
        <div className="flex items-start gap-4 shadow-lg border-2 border-border-muted rounded-xl p-3">
          {/* Heat Map Grid */}
          <div className="flex-1">
            <h4 className="font-semibold text-xl mb-2">5×5 Risk Matrix Reference</h4>
            <div className="grid grid-cols-5 gap-1">

              {/* Grid rows */}
              {[5, 4, 3, 2, 1].map(likelihood => (
                <React.Fragment key={likelihood}>
                  {[1, 2, 3, 4, 5].map(impact => {

                    const cell = heatMapData.find(d => d.likelihood === likelihood && d.impact === impact);
                    return (
                      <div
                        key={`${likelihood}-${impact}`}
                        className={`aspect-square w-56 h-36 mx-auto rounded ${getCellColor(cell?.score ?? 0)} flex flex-col items-center justify-center cursor-pointer transition-all`}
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
      </div>


      <GlobalAccordion withBorder="border-2 p-1 rounded-xl" title={
        <h3 className="flex items-center gap-3">
              <IoIosInformationCircleOutline size={19} />
              Risk Identification <Badge className="bg-danger-active" >Required</Badge>
        </h3>
      }>
        <RiskIdentificationForm />
      </GlobalAccordion>


    </div>
  )
}

export default AddRiskForm