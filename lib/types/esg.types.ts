import { ReactNode } from "react";

export interface ISSBCardProps {
  link: string;
  title: string;
  description: string;
  items: string[];
  btnString: string;
  icon: ReactNode;
}

export interface ProgressBarProps {
  completed: number;
  total: number;
}

export interface FrameworkProps {
  framework_requirements: ReactNode;
}
