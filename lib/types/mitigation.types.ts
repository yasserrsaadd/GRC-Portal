export interface ControlEffectivenessAssessmentForm {
  name: string;
  description: string;
  category: string;
  type: string;
  owner: string;
  design: string;
  objectives: string;
  risks: any[]; // assuming risks is an array; change type if more specific known
  frequency: string;
  method: string;
  procedure: string;
  implementationProgress: string | number;
  implementationStartDate: string;
  implementationEndDate: string;
  testFrequency: string;
  testMethod: string;
  testProcedure: string;
  testResult: string;
  lastTestDate: string;
  nextTestDate: string;
  reviewFrequency: string;
  reviewProcedure: string;
  reviewResult: string;
  lastReviewDate: string;
  nextReviewDate: string;
  status: string;
  reviewer: string;
  approver: string;
}
