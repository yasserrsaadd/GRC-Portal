
import { z } from "zod";

export enum IMPLEMENTATION_STATUS_OPTIONS {
  IMPLEMENTED = "Implemented",
  PARTIALLY_IMPLEMENTED = "Partially Implemented",
  NOT_IMPLEMENTED = "Not Implemented",
}

export enum EffectivenessEnum {
  INEFFECTIVE = "Ineffective",
  PARTIALLY_EFFECTIVE = "Partially Effective",
  EFFECTIVE = "Effective",
}

export enum ControlType {
  PREVENTIVE = "Preventive",
  DETECTIVE = "Detective",
  CORRECTIVE = "Corrective",
  MANUAL = "Manual",
  AUTOMATED = "Automated",
  IT_DEPENDENT = "IT-Dependent",
}

export enum TestingApproach {
  INQUIRY = "Inquiry",
  OBSERVATION = "Observation",
  INSPECTION = "Inspection of Documentation",
  RE_PERFORMANCE = "Re-performance",
  DATA_ANALYTICS = "Data Analytics/CAATs",
}

export enum ControlFrequency {
  DAILY = "Daily",
  WEEKLY = "Weekly",
  MONTHLY = "Monthly",
  QUARTERLY = "Quarterly",
  ANNUAL = "Annual",
}

export const evaluationSchema = z.object({
  control_types: z.array(z.string()),
  control_objectives: z.string(),
  controlOwner: z.string(),
  controlOperator: z.string(),
  control_frequency: z.nativeEnum(ControlFrequency),
  test_approaches: z.array(z.nativeEnum(TestingApproach)),
  test_at: z
    .string()
    .refine((s) => !Number.isNaN(Date.parse(s)), { message: "Invalid date string" }),
  implementaion_status: z.nativeEnum(IMPLEMENTATION_STATUS_OPTIONS),
  design_effectiveness: z.nativeEnum(EffectivenessEnum),
  operating_effectiveness: z.nativeEnum(EffectivenessEnum),
  evaluation: z.string(),
  evidences: z.array(z.instanceof(File)).optional(),
  mitigation_strategy_id: z.string(),
  risk_ids: z.array(z.string()),
  evaluator: z
    .object({
      id: z.number(),
      name: z.string(),
    })
    .optional(),
});

export type EvaluationFormValues = z.infer<typeof evaluationSchema>;