import { z } from 'zod';

// Risk Identification Schema
export const riskIdentificationSchema = z.object({
  riskId: z.string().optional(),
  riskEvent: z.string().min(1, 'Risk event is required'),
  riskDescription: z.string().min(1, 'Risk description is required'),
  riskCategory: z.string().min(1, 'Risk category is required'),
  riskOwner: z.string().min(1, 'Risk owner is required'),
  division: z.string().optional(),
  dateIdentified: z.string().optional(),
});

// Risk Assessment Schema
export const riskAssessmentSchema = z.object({
  likelihood: z.string().min(1, 'Likelihood is required'),
  impactSeverity: z.string().min(1, 'Impact severity is required'),
  controlEffectiveness: z.string().optional(),
  riskVelocity: z.string().optional(),
});

// Risk Treatment Strategy Schema
export const riskTreatmentSchema = z.object({
  responseStrategy: z.string().min(1, 'Response strategy is required'),
  targetResidualRisk: z.string().optional(),
  treatmentJustification: z.string().optional(),
  nextReviewDate: z.string().optional(),
});

// Impact Context Schema
export const impactContextSchema = z.object({
  financialImpact: z.string().optional(),
  strategicObjective: z.string().optional(),
  operationalImpact: z.string().optional(),
  stakeholderImpact: z.string().optional(),
});

// ESG Sustainability Indicators Schema
export const esgSustainabilitySchema = z.object({
  esgDimension: z.string().optional(),
  esgSubCategory: z.string().optional(),
  valueChainPosition: z.string().optional(),
  sustainabilityImpactNotes: z.string().optional(),
});

// Root Cause Schema
export const rootCauseSchema = z.object({
  rootCauseCategory: z.string().optional(),
  rootCauseDescription: z.string().optional(),
  supportingEvidence: z.string().optional(),
});

// KRI Schema
export const kriSchema = z.object({
  kriDescription: z.string().optional(),
  currentValue: z.string().optional(),
  threshold: z.string().optional(),
  alertLevel: z.string().optional(),
});

// Governance & Approval Schema
export const governanceApprovalSchema = z.object({
  status: z.string().optional(),
  versionNumber: z.string().optional(),
  preparedBy: z.string().optional(),
  preparationDate: z.string().optional(),
  reviewer: z.string().optional(),
  reviewDate: z.string().optional(),
});

// Complete IRO Assessment Form Schema
export const iroAssessmentFormSchema = z.object({
  identification: riskIdentificationSchema,
  assessment: riskAssessmentSchema,
  treatment: riskTreatmentSchema,
  impactContext: impactContextSchema.optional(),
  esgSustainability: esgSustainabilitySchema.optional(),
  rootCause: rootCauseSchema.optional(),
  kri: kriSchema.optional(),
  governance: governanceApprovalSchema.optional(),
});

// TypeScript type inference
export type RiskIdentificationFormData = z.infer<typeof riskIdentificationSchema>;
export type RiskAssessmentFormData = z.infer<typeof riskAssessmentSchema>;
export type RiskTreatmentFormData = z.infer<typeof riskTreatmentSchema>;
export type ImpactContextFormData = z.infer<typeof impactContextSchema>;
export type EsgSustainabilityFormData = z.infer<typeof esgSustainabilitySchema>;
export type RootCauseFormData = z.infer<typeof rootCauseSchema>;
export type KriFormData = z.infer<typeof kriSchema>;
export type GovernanceApprovalFormData = z.infer<typeof governanceApprovalSchema>;
export type IROAssessmentFormData = z.infer<typeof iroAssessmentFormSchema>;
