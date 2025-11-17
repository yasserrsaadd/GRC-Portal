import {
  ControlEffectiveness,
  IRisk,
  IRiskResponse,
  RiskImpact,
  RiskLikelihood,
  RiskStatus,
} from '@/lib/types/integrated-risk-iro.types';
import { IROAssessmentFormData } from '../riskFormSchema';

/**
 * Helper function to get cell color based on risk score
 */
export const getCellColor = (score: number): string => {
  if (score <= 3) return 'bg-warning/20 border-warning/30';
  if (score <= 6) return 'bg-warning/40 border-warning/50';
  if (score <= 12) return 'bg-info/20 border-info/50';
  return 'bg-danger/20 border-danger/50';
};

/**
 * Convert Risk Likelihood enum string to number
 */
export const getRiskLikelihoodNumber = (likelihood: string | undefined): number => {
  const likelihoodMap: Record<string, number> = {
    rare: 1,
    unlikely: 2,
    possible: 3,
    likely: 4,
    'almost-certain': 5,
  };
  return likelihoodMap[likelihood || ''] || 1;
};

/**
 * Convert Risk Impact enum string to number
 */
export const getRiskImpactNumber = (impact: string | undefined): number => {
  const impactMap: Record<string, number> = {
    insignificant: 1,
    minor: 2,
    moderate: 3,
    major: 4,
    catastrophic: 5,
  };
  return impactMap[impact || ''] || 1;
};

/**
 * Convert IRisk data to form data format
 */
export const convertRiskToFormData = (risk: IRiskResponse): any => {
  return {
    identification: {
      riskId: risk?.id || undefined,
      riskEvent: risk?.riskTitle || undefined,
      riskDescription: risk?.riskDescription || undefined,
      riskCategory: risk?.riskCategory || undefined,
      riskOwner: risk?.riskOwner?.toString() || undefined, // Maps to IRisk.riskOwner
      division: risk?.riskDivision || undefined,
      dateIdentified: risk?.identifiedAt
        ? new Date(risk.identifiedAt).toISOString().split('T')[0]
        : undefined,
    },
    assessment: {
      likelihood: risk?.riskLikelihood || undefined,
      impactSeverity: risk?.riskImpact || undefined,
      controlEffectiveness: risk?.controlEffectiveness || undefined,
      riskVelocity: risk?.riskVelocity || undefined,
    },
    treatment: {
      responseStrategy: risk?.riskTreatmentSrategy || undefined, // Note: using the typo field name from API
      targetResidualRisk: risk?.riskTeatmentScore?.toString() || undefined, // Note: using the typo field name from API
      treatmentJustification: risk?.riskTreatmentJustification || undefined,
      nextReviewDate: risk?.riskTreatmentNextReviewDate
        ? new Date(risk.riskTreatmentNextReviewDate).toISOString().split('T')[0]
        : undefined,
    },
    impactContext: {
      financialImpact: risk?.financialImpact || undefined,
      strategicObjective: risk?.strategicImpact || undefined,
      operationalImpact: risk?.operationalImpact || undefined,
      stakeholderImpact: risk?.stakeholderImpact || undefined,
    },
    esgSustainability: {
      esgDimension: risk?.esgDimension || undefined,
      sustainabilityImpactNotes: risk?.esgImpact || undefined,
    },
    rootCause: {
      rootCauseCategory: risk?.rootCauseCategory || undefined,
      rootCauseDescription: risk?.rootCause || undefined,
      supportingEvidence: risk?.rootCauseEvidence || undefined,
    },
    kri: {
      kriDescription: risk?.kri || undefined,
      currentValue: risk?.currentKriValue?.toString() || undefined,
      threshold: risk?.targetKriValue?.toString() || undefined,
    },
    governance: {
      status: risk?.riskStatus, // Updated field name
      preparedBy: risk?.preparedBy?.toString() || undefined,
      preparationDate: risk?.preparedAt
        ? new Date(risk.preparedAt).toISOString().split('T')[0]
        : undefined,
      reviewer: risk?.reviewedBy?.toString() || undefined,
      reviewDate: risk?.reviewedAt
        ? new Date(risk.reviewedAt).toISOString().split('T')[0]
        : undefined,
    },
  };
};

/**
 * Helper function to check if a value is empty or should be excluded
 */
const isEmpty = (value: any): boolean => {
  return (
    value === null ||
    value === undefined ||
    value === '' ||
    (typeof value === 'string' && value.trim() === '') ||
    (typeof value === 'number' && value === 0 && isNaN(value))
  );
};

/**
 * Helper function to remove empty values from an object
 */
const removeEmptyValues = (obj: Record<string, any>): Record<string, any> => {
  const cleaned: Record<string, any> = {};

  for (const [key, value] of Object.entries(obj)) {
    if (!isEmpty(value)) {
      cleaned[key] = value;
    }
  }

  return cleaned;
};

/**
 * Convert form data to IRisk format for API submission
 */
export const convertFormDataToRisk = (
  data: IROAssessmentFormData,
  riskId?: string,
  mode?: string,
): Partial<IRisk> => {
  const riskData = {
    riskTitle: data.identification.riskEvent,
    riskDescription: data.identification.riskDescription,
    riskCategory: data.identification.riskCategory,
    riskDivision: data.identification.division,
    riskOwner: data.identification.riskOwner ? parseInt(data.identification.riskOwner) : undefined,
    identifiedBy: data.governance?.preparedBy ? parseInt(data.governance.preparedBy) : undefined,
    identifiedAt: data.identification.dateIdentified
      ? new Date(data.identification.dateIdentified)
      : undefined,

    // Assessment - updated to match new backend API
    riskLikelihood: data.assessment.likelihood,
    riskImpact: data.assessment.impactSeverity,
    riskVelocity: data.assessment.riskVelocity,
    controlEffectiveness: data.assessment.controlEffectiveness,

    // Treatment - updated to match new backend API (with typos preserved)
    riskTreatmentSrategy: data.treatment.responseStrategy,
    riskTeatmentScore: data.treatment.targetResidualRisk
      ? parseInt(data.treatment.targetResidualRisk)
      : undefined,
    riskTreatmentJustification: data.treatment.treatmentJustification,
    riskTreatmentReviewDate: undefined, // Will be set by backend
    riskTreatmentNextReviewDate: data.treatment.nextReviewDate
      ? new Date(data.treatment.nextReviewDate)
      : undefined,

    // Impact context - updated to match new backend API
    financialImpact: data.impactContext?.financialImpact,
    strategicImpact: data.impactContext?.strategicObjective,
    operationalImpact: data.impactContext?.operationalImpact,
    stakeholderImpact: data.impactContext?.stakeholderImpact,

    // ESG - updated to match new backend API
    esgDimension: data.esgSustainability?.esgDimension,
    esgImpact: data.esgSustainability?.sustainabilityImpactNotes,

    // Root cause - updated to match new backend API
    rootCause: data.rootCause?.rootCauseDescription,
    rootCauseCategory: data.rootCause?.rootCauseCategory,
    rootCauseEvidence: data.rootCause?.supportingEvidence,

    // KRI - updated to match new backend API
    kri: data.kri?.kriDescription,
    currentKriValue: data.kri?.currentValue ? parseInt(data.kri.currentValue) : undefined,
    targetKriValue: data.kri?.threshold ? parseInt(data.kri.threshold) : undefined,

    // Governance - updated to match new backend API
    riskStatus: data.governance?.status || RiskStatus.DRAFT,
    preparedBy: data.governance?.preparedBy ? parseInt(data.governance.preparedBy) : undefined,
    preparedAt: data.governance?.preparationDate
      ? new Date(data.governance.preparationDate)
      : undefined,
    reviewedBy: data.governance?.reviewer ? parseInt(data.governance.reviewer) : undefined,
    reviewedAt: data.governance?.reviewDate ? new Date(data.governance.reviewDate) : undefined,
  };

  // Remove empty values before returning
  return removeEmptyValues(riskData);
};

// Helper functions to get numeric values for enums
export const getRiskLikelihoodValue = (likelihood: RiskLikelihood): number => {
  const values = {
    [RiskLikelihood.RARE]: 1,
    [RiskLikelihood.UNLIKELY]: 2,
    [RiskLikelihood.POSSIBLE]: 3,
    [RiskLikelihood.LIKELY]: 4,
    [RiskLikelihood.ALMOST_CERTAIN]: 5,
  };
  return values[likelihood];
};

export const getRiskImpactValue = (impact: RiskImpact): number => {
  const values = {
    [RiskImpact.INSIGNIFICANT]: 1,
    [RiskImpact.MINOR]: 2,
    [RiskImpact.MODERATE]: 3,
    [RiskImpact.MAJOR]: 4,
    [RiskImpact.CATASTROPHIC]: 5,
  };
  return values[impact];
};

export const getControlEffectivenessReduction = (effectiveness: ControlEffectiveness): number => {
  const reductions = {
    [ControlEffectiveness.NOT_EFFECTIVE]: 0,
    [ControlEffectiveness.MINIMALLY_EFFECTIVE]: 0.25,
    [ControlEffectiveness.LARGELY_EFFECTIVE]: 0.5,
    [ControlEffectiveness.EFFECTIVE]: 0.75,
  };
  return reductions[effectiveness];
};

/**
 * Append value only if it exists (skip undefined, null, empty)
 */
const appendIfExists = (formData: FormData, key: string, value: any) => {
  if (value === undefined || value === null || value === "") return;

  // File
  if (value instanceof File) {
    formData.append(key, value);
    return;
  }

  // Array
  if (Array.isArray(value)) {
    value.forEach((v) => {
      if (v != null && v !== "") formData.append(key, v);
    });
    return;
  }

  // Date → ISO
  if (value instanceof Date) {
    formData.append(key, value.toISOString());
    return;
  }

  // Default
  formData.append(key, value);
};


/**
 * Convert IRisk object to FormData (with attachments)
 */
export const convertToFormData = (
  data: IROAssessmentFormData,
  attachments?: File[] // <-- same name as backend
): FormData => {
  const formData = new FormData();

  // STEP 1 — Convert to normal JS object using your existing logic
  const riskObj = convertFormDataToRisk(data);

  // STEP 2 — Append all object fields to FormData
  Object.entries(riskObj).forEach(([key, value]) => {
    appendIfExists(formData, key, value);
  });

  // STEP 3 — Append attachments (if any)
  if (attachments && attachments.length > 0) {
    attachments.forEach((file) => {
      formData.append("attachments", file); // backend exact key
    });
  }

  return formData;
};
