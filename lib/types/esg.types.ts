import { ReactNode } from "react";

export interface ISSBCardProps {
  link: string;
  title: string;
  description: string;
  items: string[];
  btnString: string;
  icon: ReactNode;
}
