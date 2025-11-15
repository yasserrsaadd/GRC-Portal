export interface AuditEntity {
  id: string; // UUID for API operations
  entityId: string; // Display ID like ENT-001
  entity: string;
  process: string;
  businessUnit: string;
  location: string;
  department?: string;
  linkedRisks: string[];
  riskLevel: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  lastAudit: string;
  nextDue: string;
  coverageStatus: "overdue" | "scheduled" | "on-track" | "due-soon" | "never-audited";
}

export interface CoverageStatusStyle {
  icon: React.ReactNode;
  text: string;
  className: string;
}
