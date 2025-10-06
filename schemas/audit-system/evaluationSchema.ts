
import { z } from "zod";

export const evaluationSchema = z.object({
  controlId: z.string().nonempty(),
  mitigationStrategy: z.string(),
  implementationStatus: z.enum(["implemented", "pending", "not_implemented"]),
  designEffectiveness: z.enum(["effective", "ineffective"]),
  operatingEffectiveness: z.enum(["effective", "ineffective"]),
  evaluation: z.string().optional(),
  testDate: z.date().optional(),
  evaluator: z.string().optional(),
  evidence: z.instanceof(File).optional(),
  nextReviewDate: z.date().optional(),
});

export type EvaluationFormValues = z.infer<typeof evaluationSchema>;
