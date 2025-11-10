export type LikelihoodLevel = 1 | 2 | 3 | 4 | 5;
export type ImpactLevel = 1 | 2 | 3 | 4 | 5;

export type AppetiteStatus = "within" | "review" | "outside";

export interface RiskRow {
  id: string;
  event: string;
  likelihood: LikelihoodLevel;
  impact: ImpactLevel;
  score: number;
  appetite: AppetiteStatus;
  owner: string;
  startDate: string; 
  dueDate: string;   
}

export type HeatSeverity = "low" | "medium" | "high" | "extreme";

export interface HeatCell {
  id: string;
  likelihood: LikelihoodLevel;
  impact: ImpactLevel;
  count: number;
  severity: HeatSeverity;
  label: string; // Medium / High / Extreme...
}
