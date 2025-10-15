export type QAIPTabValue = 'setup' | 'standards' | 'dashboard';
export type StepTabValue = 'giasAssessment' | 'practiceAssessment' | 'customImport';
export type RatingType = 'Confirms' | 'Not Assessed' | 'Partially' | 'Generally' | 'Not Confirm';
export interface Standard {
  code: string;
  title: string;
  description: string;
  yourPractice: string;
  evidenceFile?: File | null;
  evidenceUrl: string;
  rating: RatingType;
  notes: string;
}