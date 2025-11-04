interface ITopRisks {
  actionStatus: string;
  affectedStakeholders: string[];
  alignsWithRiskAppetite: string;
  attachment: string[];
  companyName: string;
  consequences: string;
  controlEffectiveness: number;
  createdAt: string;
  event: string;
  financialExposure: number;
  financialImpactTimeframe: string;
  financialImpactType: string;
  frequency: string;
  impactId: string;
  impactOnSDG: string[];
  impactSeverity: string;
  inherentRisk: number;
  likelihoodId: string;
  opportunityID: string;
  progressTracking: number;
  reputationalImpact: string;
  residualRisk: number;
  riskId: string;
  riskOwner: string;
  riskResponse: string;
  thresholdLevel: string;
  trend: string;
  updatedAt: string;
  valueChainScope: string[];
  _id: string;
}

interface IScoreLevel {
  value: string;
  label: string;
  color: string;
  bgColor: string;
}

interface IFindingChart {
  high: number;
  medium: number;
  low: number;
  overdueActions: number;
}
