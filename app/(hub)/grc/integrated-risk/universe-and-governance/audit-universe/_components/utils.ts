import { COVERAGE_STATUS, RISK_LEVEL_STYLES } from './constants';
import type { AuditEntity } from './types';

export const getRiskLevelStyles = (level: string): string => {
  return RISK_LEVEL_STYLES[level as keyof typeof RISK_LEVEL_STYLES] || "bg-gray-100 text-gray-700 border-gray-200";
};

interface CoverageStatusConfig {
  icon: string;
  text: string;
  className: string;
}

export const getCoverageStatusConfig = (status: string): CoverageStatusConfig => {
  const statusMap: Record<string, CoverageStatusConfig> = {
    [COVERAGE_STATUS.OVERDUE]: {
      icon: "AlertTriangle",
      text: "Overdue",
      className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border bg-red-100 text-red-800 border-red-200"
    },
    [COVERAGE_STATUS.SCHEDULED]: {
      icon: "Calendar",
      text: "Scheduled",
      className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border bg-blue-100 text-blue-800 border-blue-200"
    },
    [COVERAGE_STATUS.ON_TRACK]: {
      icon: "CheckCircle2",
      text: "On Track",
      className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border bg-green-100 text-green-800 border-green-200"
    },
    [COVERAGE_STATUS.DUE_SOON]: {
      icon: "CheckCircle2",
      text: "Due Soon",
      className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border bg-amber-100 text-amber-800 border-amber-200"
    },
    [COVERAGE_STATUS.NEVER_AUDITED]: {
      icon: "CheckCircle2",
      text: "Never Audited",
      className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border bg-gray-100 text-gray-800 border-gray-200"
    },
  };

  return statusMap[status] || {
    icon: "",
    text: status,
    className: "bg-gray-50 text-gray-700 border-gray-200"
  };
};

// Helper function to generate entity ID
export const generateEntityId = (totalEntities: number): string => {
  const nextNumber = (totalEntities + 1).toString().padStart(3, '0');
  return `ENT-${nextNumber}`;
};

// Helper function to validate entity data
export const validateEntityData = (data: Partial<AuditEntity>): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.entity || data.entity.trim().length === 0) {
    errors.push("Entity name is required");
  }

  return {
    valid: errors.length === 0,
    errors
  };
};
