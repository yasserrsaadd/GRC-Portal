

export type WhyCategory = "Process" | "People" | "Technology" | "Policy" | "External";

export type WhyItem = {
  id: string;
  answer: string;
  category: WhyCategory;
  evidenceRefs: string[];
  notes: string;
  collapsed?: boolean;
};

export type RCAFormState = {
  criteria: string;
  condition: string;
  impact: string;
  evidenceIndex: string[];
  whys: WhyItem[];
  successStatement: string;
};

export type ViewMode = "issue" | "success";

export const MAX_WHYS = 5 as const;

export const createUid = () => Math.random().toString(36).slice(2, 9);

export const initialRCAState: RCAFormState = {
  criteria: "",
  condition: "",
  impact: "",
  evidenceIndex: [],
  whys: [],
  successStatement: "",
};
