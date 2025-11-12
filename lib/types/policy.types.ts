export interface RelatedPolicy {
  id: string | number;
  title: string;
  version: string;
}

export interface LastRelease {
  id: string;
  version: string;
  size: number;
  reading_time: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface PolicyDetails {
  id: number;
  title: string;
  description: string;
  type: string;
  category: string;
  department: string;
  compliance: string;
  priority: string;
  confidentiality: string;
  review_period: number | null;
  last_review_at: string | null;
  next_review_at: string | null;
  created_at: string;
  updated_at: string;
  last_release?: LastRelease | null;
  attachments?: any[];
  related_policies?: RelatedPolicy[];
}

export interface OverviewProps {
  policyDetails: PolicyDetails | null;
  loading: boolean;
}

export interface TasksProgressProps {
  policyDetails: any;
  loading: boolean;
}