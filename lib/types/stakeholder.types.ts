import { IconType } from "react-icons/lib";

export type StaticsProps = {
  data: {
    total: number;
    open: number;
    resolved: number;
    closed: number;
    positive: number;
    negative: number;
    environmental: number;
    social: number;
    governance: number;
  }
}

export type MonthlyInfo = {
  year: number;
  month: number;
  total: number;
  open: number;
  resolved: number;
  closed: number;
  positive: number;
  negative: number;
  environmental: number;
  social: number;
  governance: number;
  sentiment: number;
};

export type DashboardInfo = {
  total: number;
  open: number;
  resolved: number;
  closed: number;
  positive: number;
  negative: number;
  environmental: number;
  social: number;
  governance: number;
  monthlyInfo: MonthlyInfo[];
};

export interface StaticsCardProps {
  title: string;
  value: number;
  icon: IconType;
  color: string;
  background: string;
}

export interface Reporter {
  name?: string;
  email?: string;
  phone?: string;
}

export interface InvolvedPerson {
  name?: string;
  email?: string;
  role?: string;
  phone?: string;
}

export interface Interaction {
  id: number;
  title: string;
  category: string;
  status: string;
  priority: string;
  impact: string;
  team: string;
  location: string;
  regulatory: string;
  createdAt: string;
  description: string;
  type: string;
  relationship: string;
  reporter?: Reporter;
  involvedPersons?: InvolvedPerson[];
}