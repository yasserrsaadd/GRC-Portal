export interface Question {
  _id: string;
  text: string;
  required: boolean;
  type: 'text' | 'radio' | 'checkbox';
  options: string[];
  __v?: number;
}

export interface Group {
  _id: string;
  groupTitle: string;
  groupDescription: string;
  questions: Question[];
  __v?: number;
}

export interface Survey {
  _id: string;
  title: string;
  description: string;
  companyName: string;
  target: string; // 'external'
  isActive: boolean;
  oneTimeresponse: boolean;
  groups: Group[];
  __v?: number;
}

export type SurveyTabValue = "distribute" | "results"
export type DistributeTabValue = "surveyLink" | "sendInvitations"