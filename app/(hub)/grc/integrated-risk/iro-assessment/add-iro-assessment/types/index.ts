// ./types.ts
import type { UseFormReturn } from "react-hook-form";

/* 1. Risk Identification */
export interface RiskIdentificationFormValues {
  riskId: string;
  title: string;
  description: string;
  category: string;
  owner: string;
  division: string;
  dateIdentified: string; // YYYY-MM-DD
}

/* 2. Risk Assessment */
export interface RiskAssessmentFormValues {
  likelihood: string;
  impactSeverity: string;
  controlEffectiveness: string;
  riskVelocity: string;
}

/* 3. Risk Treatment */
export interface RiskTreatmentFormValues {
  responseStrategy: string;
  targetResidualScore: string;
  treatmentJustification: string;
  nextReviewDate: string; // YYYY-MM-DD
}

/* 4. الفورم الكامل اللى الصفحة هتستخدمه */
export interface IroFormValues
  extends RiskIdentificationFormValues,
    RiskAssessmentFormValues,
    RiskTreatmentFormValues {}

/* 5. Props للسيكشنات – كلهم بياخدوا نفس الفورم الكامل */
export interface IroFormSectionProps {
  form: UseFormReturn<IroFormValues>;
}
