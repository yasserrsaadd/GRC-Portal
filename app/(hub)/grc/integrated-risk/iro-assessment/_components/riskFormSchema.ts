import {
  ControlEffectiveness,
  EsgDimension,
  RiskCategory,
  RiskImpact,
  RiskLikelihood,
  RiskStatus,
  RiskTreatmentStrategy,
  RiskVelocity,
  RootCauseCategory,
} from '@/lib/types/integrated-risk-iro.types';
import { z } from 'zod';

// Risk Identification Schema - Updated to match new backend API
export const riskIdentificationSchema = z.object({
  riskId: z.string().optional(),
  riskEvent: z
    .string()
    .min(1, 'Risk title is required')
    .max(250, 'Risk title must be at most 250 characters'), // Maps to IRisk.riskTitle (REQUIRED)
  riskDescription: z
    .string()
    .min(1, 'Risk description is required')
    .max(2000, 'Risk description must be at most 2000 characters'), // Maps to IRisk.riskDescription (REQUIRED)
  riskCategory: z.nativeEnum(RiskCategory, {
    errorMap: () => ({ message: 'Risk category is required' }),
  }), // REQUIRED
  riskOwner: z.string().min(1, 'Risk owner is required'), // Maps to IRisk.riskOwner (REQUIRED)
  division: z.string().max(250, 'Division must be at most 250 characters').optional(), // Maps to IRisk.riskDivision
  dateIdentified: z.string().optional(), // Maps to IRisk.identifiedAt
});

// Risk Assessment Schema - Updated to match new backend API
export const riskAssessmentSchema = z.object({
  likelihood: z.nativeEnum(RiskLikelihood, {
    errorMap: () => ({ message: 'Likelihood is required' }),
  }), // Maps to IRisk.riskLikelihood (REQUIRED)
  impactSeverity: z.nativeEnum(RiskImpact, {
    errorMap: () => ({ message: 'Impact is required' }),
  }), // Maps to IRisk.riskImpact (REQUIRED)
  riskVelocity: z.nativeEnum(RiskVelocity).optional(), // Maps to IRisk.riskVelocity (optional)
  controlEffectiveness: z.nativeEnum(ControlEffectiveness).optional(), // Maps to IRisk.controlEffectiveness (optional)
});

// Risk Treatment Strategy Schema - Updated to match new backend API
export const riskTreatmentSchema = z.object({
  responseStrategy: z.nativeEnum(RiskTreatmentStrategy, {
    errorMap: () => ({ message: 'Risk response strategy is required' }),
  }), // Maps to IRisk.riskTreatmentSrategy (REQUIRED, typo in API)
  targetResidualRisk: z.string().optional(), // Maps to IRisk.riskTeatmentScore (typo in API)
  treatmentJustification: z
    .string()
    .max(2000, 'Treatment justification must be at most 2000 characters')
    .optional(), // Maps to IRisk.riskTreatmentJustification
  nextReviewDate: z.string().optional(), // Maps to IRisk.riskTreatmentNextReviewDate
});

// Impact Context Schema - Updated to match new backend API
export const impactContextSchema = z.object({
  financialImpact: z
    .string()
    .max(2000, 'Financial impact must be at most 2000 characters')
    .optional(),
  strategicObjective: z
    .string()
    .max(2000, 'Strategic impact must be at most 2000 characters')
    .optional(), // Maps to IRisk.strategicImpact
  operationalImpact: z
    .string()
    .max(2000, 'Operational impact must be at most 2000 characters')
    .optional(),
  stakeholderImpact: z
    .string()
    .max(2000, 'Stakeholder impact must be at most 2000 characters')
    .optional(),
});

// ESG Sustainability Indicators Schema - Updated to match new backend API
export const esgSustainabilitySchema = z.object({
  esgDimension: z.nativeEnum(EsgDimension).optional(), // Maps to IRisk.esgDimension
  sustainabilityImpactNotes: z
    .string()
    .max(2000, 'ESG impact notes must be at most 2000 characters')
    .optional(), // Maps to IRisk.esgImpact
});

// Root Cause Schema - Updated to match new backend API
export const rootCauseSchema = z.object({
  rootCauseCategory: z.nativeEnum(RootCauseCategory).optional(), // Maps to IRisk.rootCauseCategory
  rootCauseDescription: z
    .string()
    .max(2000, 'Root cause description must be at most 2000 characters')
    .optional(), // Maps to IRisk.rootCause
  supportingEvidence: z
    .string()
    .max(2000, 'Supporting evidence must be at most 2000 characters')
    .optional(), // Maps to IRisk.rootCauseEvidence
});

// KRI Schema - Updated to match new backend API
export const kriSchema = z.object({
  kriDescription: z.string().max(500, 'KRI description must be at most 500 characters').optional(), // Maps to IRisk.kri
  currentValue: z.string().optional(), // Maps to IRisk.currentKriValue
  threshold: z.string().optional(), // Maps to IRisk.targetKriValue
});

// Governance & Approval Schema - Updated to match new backend API
export const governanceApprovalSchema = z.object({
  status: z.nativeEnum(RiskStatus).optional(), // Maps to IRisk.riskStatus
  preparedBy: z.string().optional(), // Maps to IRisk.preparedBy
  preparationDate: z.string().optional(), // Maps to IRisk.preparedAt
  reviewer: z.string().optional(), // Maps to IRisk.reviewedBy
  reviewDate: z.string().optional(), // Maps to IRisk.reviewedAt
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
