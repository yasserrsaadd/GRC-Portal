import { Badge } from '@/components/ui/badge';
import { IROAssessmentFormData } from '../riskFormSchema';

/**
 * Default form values for risk assessment
 */
export const defaultFormValues = {
  identification: {
    riskId: '',
    riskEvent: '',
    riskDescription: '',
    riskCategory: undefined,
    riskOwner: '',
    division: '',
    dateIdentified: '',
  },
  assessment: {
    likelihood: undefined,
    impactSeverity: undefined,
    controlEffectiveness: undefined,
    riskVelocity: undefined,
  },
  treatment: {
    responseStrategy: undefined,
    targetResidualRisk: '',
    treatmentJustification: '',
    nextReviewDate: '',
  },
  impactContext: {
    financialImpact: '',
    strategicObjective: '',
    operationalImpact: '',
    stakeholderImpact: '',
  },
  esgSustainability: {
    esgDimension: undefined,
    esgSubCategory: '',
    valueChainPosition: '',
    sustainabilityImpactNotes: '',
  },
  rootCause: {
    rootCauseCategory: undefined,
    rootCauseDescription: '',
    supportingEvidence: '',
  },
  kri: {
    kriDescription: '',
    currentValue: '',
    threshold: '',
    alertLevel: '',
  },
  governance: {
    status: undefined,
    versionNumber: '',
    preparedBy: '',
    preparationDate: '',
    reviewer: '',
    reviewDate: '',
  },
};

/**
 * Heat map configuration
 */
export const HEAT_MAP_CONFIG = {
  LIKELIHOOD_RANGE: [5, 4, 3, 2, 1],
  IMPACT_RANGE: [1, 2, 3, 4, 5],
  COLORS: {
    LOW: 'bg-emerald-50',
    MEDIUM: 'bg-amber-50',
    HIGH: 'bg-sky-50',
    CRITICAL: 'bg-rose-50',
  },
  THRESHOLDS: {
    LOW: 3,
    MEDIUM: 6,
    HIGH: 12,
  },
};

/**
 * Alert messages
 */
export const ALERT_MESSAGES = {
  RISK_NOT_FOUND: {
    title: 'Risk not found',
    type: 'error' as const,
    duration: 3000,
  },
  LOAD_ERROR: {
    title: 'An error occurred. Please try again.',
    type: 'error' as const,
    duration: 5000,
  },
  LOAD_FAILED: {
    title: 'Failed to load risk data',
    type: 'error' as const,
    duration: 5000,
  },
  SAVE_SUCCESS: (mode: string) => ({
    title: mode === 'edit' ? 'Risk updated successfully' : 'Risk saved successfully',
    type: 'success' as const,
    duration: 5000,
  }),
  SAVE_FAILED: {
    title: 'Failed to save risk',
    type: 'error' as const,
    duration: 5000,
  },
  DRAFT_SAVED: {
    title: 'Draft saved',
    type: 'success' as const,
    duration: 3000,
  },
  DELETE_SUCCESS: {
    title: 'Risk deleted successfully',
    type: 'success' as const,
    duration: 3000,
  },
};

/**
 * Navigation routes
 */
export const ROUTES = {
  RISK_ASSESSMENT: '/grc/integrated-risk/iro-assessment',
};
