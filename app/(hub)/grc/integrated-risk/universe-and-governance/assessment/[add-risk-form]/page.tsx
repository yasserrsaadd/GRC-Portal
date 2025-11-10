import { TrendingUp } from "lucide-react"
import React from "react"
import { AiOutlineSave } from "react-icons/ai"
import { BiHistory } from "react-icons/bi"
import { FaCheck, FaDollarSign, FaRegFileAlt } from "react-icons/fa"
import { IoIosInformationCircleOutline } from "react-icons/io"
import { LuCalculator, LuEye } from "react-icons/lu"
import { PiLeafThin } from "react-icons/pi"
import { Button } from "@/components/common"
import GlobalAccordion from "@/components/globalAccordion/GlobalAccordion"
import RiskAssessmentForm from "@/components/iroSystem/assessment/RiskAssessmentForm"
import RiskEsgSustainabilityIndicatorsForm from "@/components/iroSystem/assessment/RiskEsgSustainabilityIndicatorsForm"
import RiskGovernanceApprovalForm from "@/components/iroSystem/assessment/RiskGovernanceApprovalForm"
import RiskIdentificationForm from "@/components/iroSystem/assessment/RiskIdentificationForm"
import RiskImpactContextForm from "@/components/iroSystem/assessment/RiskImpactContextForm"
import RiskIndicatorKriForm from "@/components/iroSystem/assessment/RiskIndicatorKriForm"
import RiskRootCauseForm from "@/components/iroSystem/assessment/RiskRootCauseForm"
import RiskSystemRelationships from "@/components/iroSystem/assessment/RiskSystemRelationships"
import RiskTreatmentStrategyForm from "@/components/iroSystem/assessment/RiskTreatmentStrategyForm"
import { Badge } from "@/components/ui/badge"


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
    <div className="border-2 border-border-strong rounded-xl shadow-sm p-4 space-y-7">

      <div className="flex items-center justify-between">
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
        <div className="flex items-start gap-4 shadow-lg border-2 border-border-muted rounded-xl p-3">
          {/* Heat Map Grid */}
          <div className="flex-1">
            <h4 className="font-semibold text-xl mb-2">5×5 Risk Matrix Reference</h4>
            <div className="grid grid-cols-5 gap-3">

              {/* Grid rows */}
              {[5, 4, 3, 2, 1].map(likelihood => (
                <React.Fragment key={likelihood}>
                  {[1, 2, 3, 4, 5].map(impact => {

                    const cell = heatMapData.find(d => d.likelihood === likelihood && d.impact === impact);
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
      </div>


      <GlobalAccordion withBorder="border-2 border-border-muted p-1 rounded-xl" title={
        <h3 className="flex items-center gap-3">
          <IoIosInformationCircleOutline size={19} />
          Risk Identification <Badge className="bg-danger-active" >Required</Badge>
        </h3>
      }>
        <RiskIdentificationForm />
      </GlobalAccordion>

      <GlobalAccordion withBorder="border-2 border-border-muted p-1 rounded-xl" title={
        <h3 className="flex items-center gap-3">
          <TrendingUp size={19} />
          Risk Assessment <Badge className="bg-danger-active" >Required</Badge>
        </h3>
      }>
        <RiskAssessmentForm />
      </GlobalAccordion>

      <GlobalAccordion withBorder="border-2 border-border-muted p-1 rounded-xl" title={
        <h3 className="flex items-center gap-3">
          <FaCheck size={19} />
          Risk Treatment Strategy <Badge className="bg-danger-active" >Required</Badge>
        </h3>
      }>
        <RiskTreatmentStrategyForm />
      </GlobalAccordion>

      <GlobalAccordion withBorder="border-2 border-border-muted p-1 rounded-xl" title={
        <h3 className="flex items-center gap-3">
          <FaDollarSign size={19} />
          Impact Context <span className="text-xs text-text-muted">Optional</span>
        </h3>
      }>
        <RiskImpactContextForm />
      </GlobalAccordion>

      <GlobalAccordion withBorder="border-2 border-border-muted p-1 rounded-xl" title={
        <h3 className="flex items-center gap-3">
          <PiLeafThin size={20} />
          ESG / Sustainability Indicators <Badge className="text-xs bg-success">For ESG risks only</Badge>
        </h3>
      }>
        <RiskEsgSustainabilityIndicatorsForm />
      </GlobalAccordion>

      
      <GlobalAccordion withBorder="border-2 border-border-muted p-1 rounded-xl" title={
        <h3 className="flex items-center gap-3">
           <IoIosInformationCircleOutline size={19} />
          Root Cause & Context <span className="text-xs text-text-muted">Optional</span>
        </h3>
      }>
        <RiskRootCauseForm />
      </GlobalAccordion>

      
      <GlobalAccordion withBorder="border-2 border-border-muted p-1 rounded-xl" title={
        <h3 className="flex items-center gap-3">
            <TrendingUp size={19} />
            Key Risk Indicator (KRI) <span className="text-xs text-text-muted">Optional</span>
        </h3>
      }>
        <RiskIndicatorKriForm />
      </GlobalAccordion>

      <RiskSystemRelationships />

      
      <GlobalAccordion withBorder="border-2 border-border-muted p-1 rounded-xl" title={
        <h3 className="flex items-center gap-3">
            <FaRegFileAlt size={19} />
            Governance & Approval
        </h3>
      }>
        <RiskGovernanceApprovalForm />
      </GlobalAccordion>

      <div>attachments</div>


      <div className="space-y-2">
        <h2 className="flex justify-between text-xl items-center">
        Version History
        <Badge className="bg-success">
        Current: v1.0
        </Badge>
        </h2>
      <div className="bg-success/10 p-3 flex justify-between text-sm items-center rounded-xl">
        <span>
          <span className="font-semibold">v1.0 (Current)</span> &mdash; Created by Sarah Johnson
        </span>
        <span>19-Oct-2023</span>
      </div>
      </div>


      <div className="flex gap-3 mt-6 justify-end">
        <Button
          className="px-6 py-2 rounded-md bg-bg-4 text-text-muted cursor-pointer hover:bg-warning/20 transition font-medium"
        >
          Cancel
        </Button>
        <Button
          className="px-6 py-2 rounded-md border-2 border-primary text-primary font-medium transition hover:bg-primary/10"
        >
          Save as Draft
        </Button>
        <Button
          className="flex items-center gap-2 px-6 py-2 rounded-md bg-primary text-white font-medium transition hover:bg-primary/70"
        >

<AiOutlineSave size={19} />
          Submit for Review
        </Button>
      </div>


    </div>
  )
}

export default AddRiskForm