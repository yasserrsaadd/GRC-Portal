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

interface DayHours {
  [date: string]: number;
}

interface EngagementData {
  engagement: string;
  days: DayHours;
  log_ids: number[];
  total_hours: number;
}

export interface TimesheetResponse {
  engagements: EngagementData[];
  week_start: string;
  week_end: string;
}

export interface TimesheetEntry {
  engagement: string;
  log_ids: number[];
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

export interface DailyHoursRow {
  activity: string;
  mon: number;
  tue: number;
  wed: number;
  thu: number;
  fri: number;
  sat: number;
  sun: number;
  total: number;
}

export interface LastRecord {
  date: string;
  userId: number;
}

export interface UserUtilization {
  baselineHours: number;
  entries: number;
  gapToMinimum: number;
  totalHours: number;
  userId: number;
  utilisationPercent: number;
}

export interface UtilizationData {
  averageHours: number;
  averageUtilisation: number;
  baselineHoursTotal: number;
  lastRecord: LastRecord;
  totalHoursAllUsers: number;
  users: UserUtilization[];
  weekEnd: string; // YYYY-MM-DD
  weekStart: string; // YYYY-MM-DD
  weeksCovered: number;
}
