/**
 * Strategy Management Types
 * Centralized type definitions for the strategy management module
 */

export interface Task {
  completed: number;
  total: number;
  overdue: number;
}

export interface Budget {
  allocated: number;
  total: number;
}

export interface Owner {
  id: number;
  name: string;
}

export type InitiativeStatus = 
  | 'On Track' 
  | 'At Risk' 
  | 'Ahead' 
  | 'Active' 
  | 'Pending' 
  | 'Inactive';

export interface Initiative {
  id: number;
  name: string;
  tasks: Task;
  objective: string;
  status: InitiativeStatus;
  progress: number;
  budget: Budget;
  owner: Owner;
  dueDate: string;
  lastUpdated: string;
  description?: string;
  risks_and_challenges?: string;
  end_date?: string;
}

export interface Milestone {
  id?: number;
  title?: string;
  phase?: string;
  status?: 'Completed' | 'In Progress' | 'Pending';
  targetDate?: string;
  due_date?: string;
  description?: string;
  budget?: number;
}

export interface TeamMember {
  id: number;
  initials: string;
  name: string;
  role: string;
  color: string;
}

export interface Document {
  id: number;
  name: string;
  size: string;
  type: string;
  date: string;
}

export interface Activity {
  id: number;
  user: string;
  action: string;
  time: string;
}

export interface AIGenerationPayload {
  processor: string;
  resources: {
    org_info: {
      company_name: string;
      annual_revenue_total: number;
    };
    recent_data?: any[];
    current_data?: any;
    required_output?: string;
    output?: string;
    output_type?: string;
  };
}

export interface AIGenerationResponse {
  ai_response?: {
    result?: string;
    strategies?: Initiative[];
    milestones?: Milestone[];
  };
}

export interface StrategyContextType {
  activeInitiativeId: number | null;
  setActiveInitiativeId: (id: number | null) => void;
  strategyData: Initiative[];
  data: Initiative[];
  setData: (data: Initiative[]) => void;
}