
import type { UseFormReturn } from "react-hook-form";


export interface RiskIdentificationFormValues {
  riskId: string;
  title: string;
  description: string;
  category: string;
  owner: string;
  division: string;
  dateIdentified: string; // YYYY-MM-DD
}


export interface RiskAssessmentFormValues {
  likelihood: string;
  impactSeverity: string;
  controlEffectiveness: string;
  riskVelocity: string;
}


export interface RiskTreatmentFormValues {
  responseStrategy: string;
  targetResidualScore: string;
  treatmentJustification: string;
  nextReviewDate: string; // YYYY-MM-DD
}


export interface IroFormValues
  extends RiskIdentificationFormValues,
    RiskAssessmentFormValues,
    RiskTreatmentFormValues {}


export interface IroFormSectionProps {
  form: UseFormReturn<IroFormValues>;
}


export interface RiskIdentificationFormValues {
  riskId: string;
  title: string;
  description: string;
  category: string;
  owner: string;
  division: string;
  dateIdentified: string; // YYYY-MM-DD
}


export interface RiskAssessmentFormValues {
  likelihood: string;
  impactSeverity: string;
  controlEffectiveness: string;
  riskVelocity: string;
}


export interface RiskTreatmentFormValues {
  responseStrategy: string;
  targetResidualScore: string;
  treatmentJustification: string;
  nextReviewDate: string; // YYYY-MM-DD
}


export interface ImpactContextFormValues {
  financialImpactEstimate: string;
  strategicObjectiveImpacted: string;
  operationalImpact: string;
  stakeholderImpact: string;
}


export interface EsgIndicatorsFormValues {
  esgDimension: string;
  esgSubCategory: string;
  valueChainPosition: string;
  sustainabilityNotes: string;
}


export interface IroFormValues
  extends RiskIdentificationFormValues,
    RiskAssessmentFormValues,
    RiskTreatmentFormValues,
    ImpactContextFormValues,
    EsgIndicatorsFormValues {}


export interface IroFormSectionProps {
  form: UseFormReturn<IroFormValues>;
}