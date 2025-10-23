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

export interface TimesheetEntry {
  engagement: string;
  monday: number;
  tuesday: number;
  wednesday: number;
  thursday: number;
  friday: number;
  saturday: number;
  sunday: number;
  total: number;
}

export interface Log {
  activity_type: string;
  company_id: number;
  created_at: string;
  created_by: number;
  date: string;
  description: string;
  engagement: string;
  hours_worked: string;
  id: number;
  status: string;
  updated_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  position?: string;
  about?: string;
}
