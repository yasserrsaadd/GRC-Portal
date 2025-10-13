import type { ReactNode } from "react";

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

export interface Question {
  id: string;
  text?: string;
  disclosure_text?: string;
  answer?: string;
  isComplete?: boolean;
}

export interface Topic {
  id: string;
  index: string;
  title: string;
  description: string;
  disclosures: Question[];
  reviewers?: string[];
  due_date?: string;
  double_materiality_uid?: string;
  comments?: string[];
  quantitative_metrics?: any[];
  qualitative_metrics?: any[];
  quality_assurance?: any;
  framework_requirements?: any;
  xbrl_tags?: any[];
  evidences?: any[];
}

export interface Section {
  id: string;
  title: string;
  topics: Topic[];
}

export interface AccordionDemoProps {
  framework: string;
  previousReportid?: string;
}

export interface QualityAssuranceProps {
  topicId: string;
  quality_assurance?: {
    data_source?: string;
    verification?: string;
    methodology_type?: string;
    quality_label?: string;
    quality_score?: number;
  };
}

interface QuantitativeMetric {
  id?: string;
  metric_name: string;
  current_value: number;
  target_value: number;
  status: string;
  metric_unit?: string;
}

interface QualitativeMetric {
  id?: string;
  metric_name: string;
  current_value: string;
  target_value: string;
  status: string;
}

export interface PerformanceProps {
  topicId: string;
  quantitative_metrics?: QuantitativeMetric[];
  qualitative_metrics?: QualitativeMetric[];
}

type EvidenceData = {
  id: string;
  name: string;
  url: string;
  tagged_users?: Array<{
    id: number;
    name: string;
  }>;
};

export type EvidenceProps = {
  topicId: string;
  evidences: EvidenceData[];
};

export interface FileUploadData {
  name: string;
  id?: string;
  file?: File;
  mimetype?: string;
  size?: number;
  created_at?: string;
  updated_at?: string;
  loading: boolean;
  success: boolean;
  tempId: string;
}


export interface CompanyUser {
  id: number;
  name: string;
  email?: string;
}

export interface UserOption {
  value: string;
  label: string;
}

export interface DocVaultUploadResponse {
  data: {
    id: string;
    name: string;
    mimetype: string;
    size: number;
    created_at: string;
    updated_at: string;
  };
}

export interface EvidenceApiResponse {
  topic: {
    evidences: Array<{
      id: string;
      name: string;
      url: string;
      tagged_users?: Array<{
        id: number;
        name: string;
      }>;
    }>;
  };
}

export interface CompanyUsersResponse {
  users: CompanyUser[];
}

export interface ReportCardProps {
  previousReportid: string;
  framework: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}