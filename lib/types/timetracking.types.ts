export interface EntryData {
  date?: string;
  engagement: string;
  activity_type: string;
  hours_worked: number;
  description: string;
  status?: string;
}

interface TopLog {
  engagement: string;
  hours: number;
  id: number;
}

export interface SummaryData {
  approved_approvals: number;
  declined_approvals: number;
  pending_approvals: number;
  top_logs_this_month: TopLog[];
  total_hours_month: number;
  total_hours_week: number;
}
