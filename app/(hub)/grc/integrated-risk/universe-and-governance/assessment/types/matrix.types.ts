export type Level = 1 | 2 | 3 | 4 | 5;
export interface CriterionLevel { level: Level; title: string; lines: string[]; }
export interface RowCriterion { name: string; byLevel: CriterionLevel[]; }


// =====================================
// File: app/(dashboard)/risk-matrix/types/risk.types.ts
// =====================================


export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type RiskAppetite = 'within' | 'review' | 'outside';
export type RiskStatus = 'PENDING' | 'COMPLETE' | 'REVIEW';


export interface Risk {
id: string;
event: string;
likelihood: number;
impact: number;
score: number;
level: RiskLevel;
appetite: RiskAppetite;
owner: string;
dueDate: string;
status: RiskStatus | string;
}


export interface HeatMapCell {
likelihood: number;
impact: number;
score: number;
count: number;
riskIds: string[];
}