export interface AuditEntity {
  id: string;
  entity: string;
  process: string;
  businessUnit: string;
  location: string;
  linkedRisks: string;
  riskLevel: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  lastAudit: string;
  nextDue: string;
  coverageStatus: "overdue" | "scheduled" | "on-track";
}

export interface CoverageStatusStyle {
  icon: React.ReactNode;
  text: string;
  className: string;
}
