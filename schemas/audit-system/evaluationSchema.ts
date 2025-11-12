
import { z } from "zod";

export const evaluationSchema = z.object({
  control_types: z.array(z.string()),
  control_objectives: z.string(),
  control_frequency: z.string(),
  test_approaches: z.array(z.string()),
  test_at: z
    .string()
    .refine((s) => !Number.isNaN(Date.parse(s)), { message: "Invalid date string" }),
  implementaion_status: z.enum([
    "Implemented",
    "Pending",
    "Not Implemented",
  ]),
  design_effectiveness: z.enum([
    "Effective",
    "Ineffective",
  ]),
  operating_effectiveness: z.enum([
    "Effective",
    "Ineffective"
  ]),
  evaluation: z.string(),
  evidences: z.array(z.instanceof(File)),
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
