export interface Question {
  questionId: string;
  questionText: string;
  type: 'text' | 'radio' | 'checkbox';
  responseCount: number;
  required: boolean;
  textResponses?: string[];
  options?: { option: string; count: number }[];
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
  target: string;
  isActive: boolean;
  oneTimeresponse: boolean;
  groups: Group[];
  __v?: number;
}

export type SurveyTabValue = 'distribute' | 'results';
export type DistributeTabValue = 'surveyLink' | 'sendInvitations';
export type ResultsTabValue = 'analytics' | 'response';
export type CreateQuesTabValue = 'builder' | 'preview';

export interface AnalyticsProps {
  survey: any;
  analytics: any;
  surveyInfo?: {
    title: string;
    target: string;
    createdAt: string;
    totalResponses: number;
  } | null;
}

export interface BuilderQuestion {
  text: string;
  type: 'text' | 'radio' | 'checkbox';
  options: string[];
  required: boolean;
  [key: string]: any;
}

export interface QuestGroup {
  id: number;
  groupTitle: string;
  groupDescription: string;
  questions: BuilderQuestion[];
}

export interface SurveyBuilderProps {
  id: string;
  register: any;
  errors: any;
  control: any;
  oneTimeresponse: boolean;
  setValue: any;
  groups: QuestGroup[];
  handleGroupTitleChange: (groupId: number, value: string) => void;
  handleGroupDescriptionChange: (groupId: number, value: string) => void;
  handleAddGroup: () => void;
  removeGroup: (groupId: number) => void;
  handleAddQuestion: (groupId: number) => void;
  handleQuestionChange: (groupId: number, questionIndex: number, field: string, value: any) => void;
  handleOptionChange: (
    groupId: number,
    questionIndex: number,
    optionIndex: number,
    value: string,
  ) => void;
  handleAddOption: (groupId: number, questionIndex: number) => void;
  removeQuestion: (groupId: number, questionIndex: number) => void;
  moveQuestionUp: (groupId: number, questionIndex: number) => void;
  moveQuestionDown: (groupId: number, questionIndex: number) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export interface SurveyOverviewProps {
  survey: any;
  analytics: any;
  surveyInfo?: {
    title: string;
    target: string;
    createdAt: string;
    totalResponses: number;
  } | null;
}

export interface CreateSurvey {
  title: string;
  description: string;
  target: string;
  oneTimeresponse: boolean;
  groups: Array<{
    groupTitle: string;
    groupDescription: string;
    questions: BuilderQuestion[];
  }>;
}

export interface SendEmailPayload {
  name: string;
  senderEmail: string;
  companyName: string;
  message: string;
  link: string;
  destination: string[];
}
