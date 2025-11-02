export interface Plan {
  annual_hours_per_resource: number;
  code: string;
  created_at: string;
  id: number;
  kris: string;
  method: string;
  name: string;
  objectives: string | null;
  planned_hours: number;
  resources: number;
  status: string;
  summary: string;
  updated_at: string;
  year: number;
  period: string;
  startYear: string;
  endYear?: string;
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