export interface Plan {
  name: string;
  period: string;
  summary: string;
  objectives: string;
  ftes: number;
  work_days_per_fte: number;
  hours_per_day: number;
  non_audit_percent: number;
  training_percent: number;
  admin_percent: number;
  planned_hours: number;
  utilization_percent: number;
  utilized_hours: number;
  total_available_hours: number;
  buffer_hours: number;
  id?: number | string;
  owner_id?: number | string;
  created_at?: string;
  updated_at?: string;
  owner?: {
    id: number | string;
    name: string;
  };
  code?: string;
}

export interface EngagementForm {
  engagementName: string;
  engagementType: string;
  engagementObjective: string;
  engagementScope: string;
  teamLead: string;
  processOwner: string;
  teamMembers: (string | number)[];
  additionalResources: (string | number)[];
  estimatedHours: number;
  teamSize: number;
  riskCategory: string;
  priorityLevel: string;
  riskRationale: string;
  plannedQuarter: string;
  currentStatus: string;
  plannedStartDate: string | Date | null;
  plannedEndDate: string | Date | null;
  strategicAlignment: string;
  additionalNotes: string;
  // plan_id?: number | string | undefined | null;
}

export interface Owner {
  id: string;
  name: string;
};