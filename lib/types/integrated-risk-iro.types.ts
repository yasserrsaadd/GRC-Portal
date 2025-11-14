// Legacy type - keeping for backward compatibility
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

// ===== ENUMERATIONS =====

export enum RiskCategory {
  OPERATIONAL = 'operational',
  STRATEGIC = 'strategic',
  FINANCIAL = 'financial',
  COMPLIANCE = 'compliance',
  REPUTATIONAL = 'reputational',
  TECHNOLOGICAL = 'technological',
  ESG = 'esg'
}

export enum RiskLikelihood {
  RARE = 'rare',                    // Value: 1
  UNLIKELY = 'unlikely',            // Value: 2
  POSSIBLE = 'possible',            // Value: 3
  LIKELY = 'likely',                // Value: 4
  ALMOST_CERTAIN = 'almost-certain' // Value: 5
}

export enum RiskImpact {
  INSIGNIFICANT = 'insignificant',  // Value: 1
  MINOR = 'minor',                  // Value: 2
  MODERATE = 'moderate',            // Value: 3
  MAJOR = 'major',                  // Value: 4
  CATASTROPHIC = 'catastrophic'     // Value: 5
}

export enum RiskVelocity {
  SLOW = 'slow',
  MODERATE = 'moderate',
  FAST = 'fast'
}

export enum ControlEffectiveness {
  NOT_EFFECTIVE = 'not-effective',           // Reduction: 0%
  MINIMALLY_EFFECTIVE = 'minimally-effective', // Reduction: 25%
  LARGELY_EFFECTIVE = 'largely-effective',   // Reduction: 50%
  EFFECTIVE = 'effective'                    // Reduction: 75%
}

export enum RiskTreatmentStrategy {
  ACCEPT = 'accept',
  MITIGATE = 'mitigate',
  TRANSFER = 'transfer',
  AVOID = 'avoid'
}

export enum RiskStatus {
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  UNDER_REVIEW = 'under-review',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  ARCHIVED = 'archived'
}

export enum EsgDimension {
  ENVIRONMENTAL = 'environmental',
  SOCIAL = 'social',
  GOVERNANCE = 'governance'
}

export enum RootCauseCategory {
  PROCESS = 'process',
  PEOPLE = 'people',
  TECHNOLOGY = 'technology',
  EXTERNAL = 'external',
  GOVERNANCE = 'governance'
}

// ===== DATA MODELS =====

// Risk Model (Full Schema) - Updated to match new backend API
export interface IRisk {
  id?: string;                             // UUID (auto-generated)
  riskTitle?: string;                      // Max 250 characters (required in validation)
  riskDescription?: string;                // Max 2000 characters (required in validation)
  riskCategory?: RiskCategory;             // Enum (required in validation)
  riskDivision?: string;                   // Max 250 characters
  riskOwner?: number;                      // User ID (min: 1, required in validation)
  identifiedBy?: number;                   // User ID (min: 1)
  identifiedAt?: Date;                     // ISO 8601 date
  riskLikelihood?: RiskLikelihood;         // Enum (required in validation)
  riskImpact?: RiskImpact;                 // Enum (required in validation)
  riskVelocity?: RiskVelocity;             // Enum
  controlEffectiveness?: ControlEffectiveness; // Enum
  riskTreatmentSrategy?: RiskTreatmentStrategy; // Enum (required in validation, note: typo in API)
  riskTeatmentScore?: number;              // Min: 0 (note: typo in API)
  riskTreatmentJustification?: string;     // Max 2000 characters
  riskTreatmentReviewDate?: Date;          // ISO 8601 date
  riskTreatmentNextReviewDate?: Date;      // ISO 8601 date
  financialImpact?: string;                // Max 2000 characters
  strategicImpact?: string;                // Max 2000 characters
  operationalImpact?: string;              // Max 2000 characters
  stakeholderImpact?: string;              // Max 2000 characters
  esgDimension?: EsgDimension;             // Enum
  esgImpact?: string;                      // Max 2000 characters
  rootCause?: string;                      // Max 2000 characters
  rootCauseCategory?: RootCauseCategory;   // Enum
  rootCauseEvidence?: string;              // Max 2000 characters
  kri?: string;                            // Max 500 characters
  currentKriValue?: number;                // Min: 0
  targetKriValue?: number;                 // Min: 0
  riskStatus?: RiskStatus;                 // Enum (note: field name is riskStatus in API)
  preparedBy?: number;                     // User ID (min: 1)
  preparedAt?: Date;                       // ISO 8601 date
  reviewedBy?: number;                     // User ID (min: 1)
  reviewedAt?: Date;                       // ISO 8601 date
}

// Risk Response Model (extends IRisk with additional GET response fields)
export interface IRiskResponse extends IRisk {
  code?: string;                           // Risk code like "RISK-000001"
  createdAt?: Date;                        // Auto-generated timestamp
  updatedAt?: Date;                        // Auto-generated timestamp
  residualRiskScore?: number;              // Calculated residual risk score
  riskScore?: number;                      // Calculated risk score
  riskLevel?: string;                      // Calculated risk level (low/medium/high)
}

// Dashboard Response Model
export interface DashboardResponse {
  totalRisks: number;
  totalCriticalRisks: number;
  totalHighRisks: number;
  totalMediumRisks: number;
  totalLowRisks: number;
}

// Statistics Response Model
export interface StatisticsResponse {
  totalRisks: number;
  statistics: Array<{
    category: string;
    total: number;
    risks: Array<{
      level: string;
      count: number;
      percentage: number;
    }>;
  }>;
}

// ===== ERROR RESPONSE MODELS =====

export interface ApiErrorResponse {
  statusCode: number;
  message: string | string[];
  error: string;
}

export interface BadRequestError extends ApiErrorResponse {
  statusCode: 400;
  message: string[];
  error: 'Bad Request';
}

export interface UnauthorizedError extends ApiErrorResponse {
  statusCode: 401;
  message: 'Unauthorized';
  error: 'Unauthorized';
}

export interface NotFoundError extends ApiErrorResponse {
  statusCode: 404;
  message: string;
  error: 'Not Found';
}

export interface InternalServerError extends ApiErrorResponse {
  statusCode: 500;
  message: 'Internal server error';
  error: 'Internal Server Error';
}

// ===== UTILITY TYPES =====

// Helper type for creating new risks (without auto-generated fields)
export type CreateRiskRequest = Omit<IRisk, 'id' | 'createdAt' | 'updatedAt'> & {
  id?: string; // Optional for creation
};

// Helper type for updating risks (all fields optional except id)
export type UpdateRiskRequest = Partial<Omit<IRisk, 'id' | 'createdAt' | 'updatedAt'>> & {
  id: string;
};

// Helper functions to get numeric values for enums
export const getRiskLikelihoodValue = (likelihood: RiskLikelihood): number => {
  const values = {
    [RiskLikelihood.RARE]: 1,
    [RiskLikelihood.UNLIKELY]: 2,
    [RiskLikelihood.POSSIBLE]: 3,
    [RiskLikelihood.LIKELY]: 4,
    [RiskLikelihood.ALMOST_CERTAIN]: 5
  };
  return values[likelihood];
};

export const getRiskImpactValue = (impact: RiskImpact): number => {
  const values = {
    [RiskImpact.INSIGNIFICANT]: 1,
    [RiskImpact.MINOR]: 2,
    [RiskImpact.MODERATE]: 3,
    [RiskImpact.MAJOR]: 4,
    [RiskImpact.CATASTROPHIC]: 5
  };
  return values[impact];
};

export const getControlEffectivenessReduction = (effectiveness: ControlEffectiveness): number => {
  const reductions = {
    [ControlEffectiveness.NOT_EFFECTIVE]: 0,
    [ControlEffectiveness.MINIMALLY_EFFECTIVE]: 0.25,
    [ControlEffectiveness.LARGELY_EFFECTIVE]: 0.5,
    [ControlEffectiveness.EFFECTIVE]: 0.75
  };
  return reductions[effectiveness];
};
