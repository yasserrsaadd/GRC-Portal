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
}