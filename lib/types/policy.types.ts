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
  activities?: ActivityType[];
}

export interface OverviewProps {
  policyDetails: PolicyDetails | null;
  loading: boolean;
}

export interface TasksProgressProps {
  policyDetails: any;
  loading: boolean;
}

export type ReleaseStatus = 'active' | 'archived' | 'draft' | string;

export interface Release {
  id: string | number;
  version: string;
  status: ReleaseStatus;
  created_at: string;
  updated_at: string;
  size: number;
  reading_time: number;
}

export interface ApprovalProps {
  policyDetails: PolicyDetails | null;
}
export interface ActivityProps {
  policyDetails: PolicyDetails | null;
}

export interface ActivityType {
  id: string | number;
  user: {
    id: string | number;
    name: string;
  };
  action: string;
  created_at: string;
}
