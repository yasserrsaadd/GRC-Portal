export type QAIPTabValue = 'setup' | 'standards' | 'dashboard';
export type StepTabValue = 'giasAssessment' | 'practiceAssessment';
// | 'customImport';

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

export type RatingType =
  | 'Conforms'
  | 'Generally Conforms'
  | 'Partially Conforms'
  | 'Does Not Conform'
  | 'Not Assessed';

export interface Standard {
  standard: string;
  standard_description: string;
  rating: RatingType | '';
  notes: string;
  evidence: any[];
  evidenceFile?: File | null;
  evidenceUrl?: string;
}

export interface Principle {
  principle: string;
  principle_description: string;
  principle_assessment: string;
  standards: Standard[];
}

export interface Domain {
  id: string;
  domain: string;
  domain_description: string;
  rating: RatingType | '';
  notes: string;
  evidence: any[];
  evidenceFile?: File | null;
  evidenceUrl?: string;
  principles: Principle[];
}

export interface AssessmentData {
  assessment: Domain[];
  metadata: {
    name: string;
    title: string;
    version: string;
    updated: string;
  };
}

//For MockData
export interface MockStandard {
  code: string;
  title: string;
  description: string;
  yourPractice: string;
  rating: RatingType;
  notes: string;
  evidenceFile: File | null;
  evidenceUrl: string;
  evidence?: any[];
}

export interface MockDomain {
  id: string;
  name: string;
  standards: MockStandard[];
}
