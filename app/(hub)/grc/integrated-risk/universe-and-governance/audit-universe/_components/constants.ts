/**
 * Constants for Audit Universe Management System
 */

// Coverage Status Values
export const COVERAGE_STATUS = {
  OVERDUE: "overdue",
  SCHEDULED: "scheduled",
  ON_TRACK: "on track",
  DUE_SOON: "due soon",
  NEVER_AUDITED: "Never audited",
} as const;

// Risk Levels
export const RISK_LEVELS = {
  CRITICAL: "CRITICAL",
  HIGH: "HIGH",
  MEDIUM: "MEDIUM",
  LOW: "LOW",
} as const;

// Default Values
export const DEFAULT_ITEMS_PER_PAGE = 10;
export const DEFAULT_COVERAGE_STATUS = COVERAGE_STATUS.SCHEDULED;
export const DEFAULT_RISK_LEVEL = RISK_LEVELS.MEDIUM;

// Filter Options
export const ITEMS_PER_PAGE_OPTIONS = [5, 10, 20, 50, 100] as const;

// Entity ID Prefix
export const ENTITY_ID_PREFIX = "ENT-";
export const ENTITY_ID_PADDING = 3;

// Risk Level Colors
export const RISK_LEVEL_STYLES = {
  [RISK_LEVELS.CRITICAL]: "px-3 py-1.5 bg-[#FFE9E9] text-danger",
  [RISK_LEVELS.HIGH]: "px-3 py-1.5 bg-[#FFEDD5] text-[#B45309]",
  [RISK_LEVELS.MEDIUM]: "bg-[#FFFBEB] text-[#B45309]",
  [RISK_LEVELS.LOW]: "bg-[#ECFDF5] text-[#065F46]",
} as const;

// Risk Level Calculation Thresholds
export const RISK_SCORE_THRESHOLDS = {
  CRITICAL: 15,
  HIGH: 10,
  MEDIUM: 5,
} as const;

// Likelihood Scores
export const LIKELIHOOD_SCORES = {
  'rare': 1,
  'unlikely': 2,
  'possible': 3,
  'likely': 4,
  'almost-certain': 5,
} as const;

// Impact Scores
export const IMPACT_SCORES = {
  'insignificant': 1,
  'minor': 2,
  'moderate': 3,
  'major': 4,
  'catastrophic': 5,
} as const;

// API Error Messages
export const ERROR_MESSAGES = {
  FETCH_FAILED: "Failed to load data. Please try again.",
  SAVE_FAILED: "Failed to save. Please try again.",
  DELETE_FAILED: "Failed to delete. Please try again.",
  UPDATE_FAILED: "Failed to update. Please try again.",
  NETWORK_ERROR: "Network error. Please check your connection.",
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  ENTITY_CREATED: "Entity created successfully",
  ENTITY_UPDATED: "Entity updated successfully",
  ENTITY_DELETED: "Entity deleted successfully",
  CONFIG_SAVED: "Configuration saved successfully",
} as const;

// Loading Messages
export const LOADING_MESSAGES = {
  LOADING_DATA: "Loading audit universe data...",
  LOADING_FIELDS: "Loading fields...",
  LOADING_RISKS: "Loading risks...",
  LOADING_CONFIG: "Loading configuration...",
  SAVING: "Saving...",
} as const;
