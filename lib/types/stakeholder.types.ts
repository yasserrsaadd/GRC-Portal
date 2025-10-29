import type { IconType } from 'react-icons/lib';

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
  };
};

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

export interface FeedbackStatics {
  totalFeedbacks: number;
  pendingResponse: number;
  avgSatisfactionScore: number;
  positiveSentiment: number;
  improvementsImplemented: number;
  avgResponseTime: number;
  positiveFeedbackVsLastMonth: {
    thisMonth: number;
    lastMonth: number;
    percentChange: number;
  };
  responseTimeVsLastQuarter: {
    currentQuarter: number;
    lastQuarter: number;
    percentImprovement: number;
  };
  followUpCompletionRate: number;
  breakdown: {
    byStatus: {
      open: number;
      inProgress: number;
      resolved: number;
      closed: number;
      rejected: number;
    };
    byType: {
      complaint: number;
      suggestion: number;
      praise: number;
      question: number;
      bugReport: number;
      other: number;
    };
  };
  trends: {
    thisMonth: number;
    lastMonth: number;
    percentChange: number;
  };
}

export interface Stat {
  title: string;
  number: number | string;
  label: string;
}
export interface FeedbackTrend {
  icon: IconType;
  value: number;
  label: string;
  title: string;
}

export interface Contact {
  name?: string;
  email?: string;
  phone?: string;
}

export interface Feedback {
  id: string;
  type: string;
  summary: string;
  details: string;
  followUpAction: string | null;
  followUpDueAt: string | null;
  source: string;
  status: string;
  contact?: Contact;
  category: string;
  team: string;
  regulatory: string;
  label: string;
  score: number;
  createdAt: string;
  updatedAt: string;
}

export interface AnalyticsData {
  groupAnalysis: {
    shareholders: number;
    investors: number;
    employees: number;
    customers: number;
    suppliers: number;
    communities: number;
    government: number;
    others: number;
    other: number;
  };
  distributionAnalysis: {
    environmental: number;
    social: number;
    governance: number;
  };
}

export type TabValue =
  | 'dashboard'
  | 'interactions'
  | 'incidents'
  | 'feedback'
  | 'questionnaire'
  | 'analytics';

export interface CreateInteraction {
  title: string;
  category: string;
  priority: string;
  impact: string;
  team: string;
  location?: string;
  regulatory?: string;
  description: string;
  type: string;
  relationship: string;
  reporter?: Reporter | null;
  involvedPersons?: InvolvedPerson[];
  anonymous?: boolean;
}

export interface CreateIncident {
  title: string;
  type: string;
  priority: string;
  impact: string;
  team: string;
  location?: string;
  description: string;
  regulatory?: string;
}

export interface CreateFeedback {
  summary: string;
  type?: string | null;
  team?: string | null;
  assignedTo?: string | null;
  source?: string | null;
  category?: string | null;
  details: string;
  followUpDueAt?: string | null;
  contact?: {
    name: string;
    phone?: string | null;
    email?: string | null;
  };
}
