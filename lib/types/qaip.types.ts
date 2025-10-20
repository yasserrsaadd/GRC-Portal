export type QAIPTabValue = 'setup' | 'standards' | 'dashboard';
export type StepTabValue = 'giasAssessment' | 'practiceAssessment' | 'customImport';
export type RatingType = 'Conforms' | 'Not Assessed' | 'Partially' | 'Generally' | 'Not Conform';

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

export interface UKCodeStandard {
  code: string;
  title: string;
  description: string;
  yourPractice: string;
  evidenceFile: File | null;
  evidenceUrl: string;
  rating: RatingType;
  notes: string;
}

export interface Outcome {
  id: string;
  name: string;
  standards: UKCodeStandard[];
}

export interface GIASStandard {
  code: string;
  // subCode?: string;
  title: string;
  description: string;
  yourPractice: string;
  evidenceFile: File | null;
  evidenceUrl: string;
  rating: RatingType;
  notes: string;
}

export interface Domain {
  id: string;
  name: string;
  standards: GIASStandard[];
}
