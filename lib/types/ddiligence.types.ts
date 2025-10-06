import { ComponentType } from "react";

export interface DDCardProps {
  link: string;
  title: string;
  description: string;
  items: string[];
  btnText: string;
  icon: ComponentType;
}

export type TabValue = "preInvestment" | "dueDiligence" | "aiInsights" | "priExport"