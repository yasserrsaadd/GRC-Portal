import { ComponentType } from 'react';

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
