import type { ComponentType } from 'react';

export interface DDCardProps {
  link: string;
  title: string;
  description: string;
  items: string[];
  btnText: string;
  icon: ComponentType;
}

export type TabValue = 'preInvestment' | 'dueDiligence' | 'aiInsights' | 'priExport';

export type DDTabValue = 'analysis' | 'assessment';

export type PRITabValue = 'environment' | 'governance' | 'social';

export interface ScreeningCardTypes {
  id: number;
  name: string;
  score: number;
  category: string;
  priority: string;
  sector: string;
  recommendation: string;
  greenFlags: string[];
  date: string;
  details: string[];
  steps: string[];
}

export interface DDAnalysisCard {
  id: number;
  title: string;
  score: number;
  category: string;
  priority: string;
  sector: string;
  valuePotential: string;
  recommendation: string;
  valueCreationLevers: { id: number; name: string; timeFrame: string; potentialValue: string }[];
  date: string;
  details: string[];
  steps: string[];
}

export type ESGTabValue = 'assessment' | 'report';

export type AssessTabValue = 'environment' | 'social' | 'governance';

// Assessmnts types

export interface Question {
  id: string;
  questionText: string;
  CSRDReference: string;
  TrafficLight: 'Red' | 'Yellow' | 'Green' | null;
  readinessLevel: number | null;
  solved: boolean;
  actionItems: string[];
  dueDate: string[];
  // evidence: [{ name: string; url: string }[] | null, string | null] | null;
  evidence: [{ name: string; url: string }[] | null, string | null];
  owner: { user_name: string }[];
  taged: string[];
}

export interface Topic {
  id: string;
  name: string;
  questions: Question[];
}

export interface Category {
  categoryName: string;
  title: string;
  url: string;
  percentage: number;
  solved: boolean;
  topics: Topic[];
}

export interface ESGDueDiligenceData {
  'ESG Due Diligence': Category[];
  'Readiness Level': {
    '1': string;
    '2': string;
    '3': string;
    '4': string;
    '5': string;
    '6': string;
  };
  percentage: number;
  solved: boolean;
}

export interface User {
  id: number;
  name: string;
  email: string;
  position: string | null;
  about: string | null;
  phone: string | null;
  country: string | null;
  profile_image: string | null;
  settings: Record<string, any>;
  status: string;
  created_at: string;
  updated_at: string;
  organization_id: number;
}

export interface UsersResponse {
  users: User[];
}

export interface ReadinessLevelConfig {
  id: number;
  level: string;
  bg: string;
  text: string;
  border: string;
}
