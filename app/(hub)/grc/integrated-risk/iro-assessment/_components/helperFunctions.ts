import { IROAssessmentFormData } from './riskFormSchema';


export const convertToFormData = (data: IROAssessmentFormData): FormData => {
  const formData = new FormData();

  // Helper to append if value exists
  const appendIfExists = (key: string, value: string | undefined) => {
    if (value) formData.append(key, value);
  };

  // Helper to append array values (comma-separated string to array)
  const appendArray = (key: string, value: string | undefined) => {
    if (value) {
      const items = value
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s);
      items.forEach((item) => formData.append(key, item));
    }
  };

  // Risk Identification
  appendIfExists('riskId', data.identification.riskId);
  appendIfExists('event', data.identification.riskEvent);
  appendIfExists('riskDescription', data.identification.riskDescription);
  appendIfExists('riskCategory', data.identification.riskCategory);
  appendIfExists('riskOwner', data.identification.riskOwner);
  appendIfExists('division', data.identification.division);
  appendIfExists('dateIdentified', data.identification.dateIdentified);

  // Risk Assessment
  appendIfExists('likelihoodId', data.assessment.likelihood);
  appendIfExists('impactSeverity', data.assessment.impactSeverity);
  appendIfExists('controlEffectiveness', data.assessment.controlEffectiveness);
  appendIfExists('riskVelocity', data.assessment.riskVelocity);

  // Risk Treatment Strategy
  appendIfExists('riskResponse', data.treatment.responseStrategy);
  appendIfExists('targetResidualRisk', data.treatment.targetResidualRisk);
  appendIfExists('treatmentJustification', data.treatment.treatmentJustification);
  appendIfExists('nextReviewDate', data.treatment.nextReviewDate);

  // Impact Context
  appendIfExists('financialExposure', data.impactContext?.financialImpact);
  appendIfExists('financialImpactType', data.impactContext?.strategicObjective);
  appendIfExists('operationalImpact', data.impactContext?.operationalImpact);
  appendArray('affectedStakeholders[]', data.impactContext?.stakeholderImpact);

  // ESG Sustainability
  appendIfExists('esgImpactDomain', data.esgSustainability?.esgDimension);
  appendIfExists('esgSubCategory', data.esgSustainability?.esgSubCategory);
  appendArray('valueChainScope[]', data.esgSustainability?.valueChainPosition);
  appendIfExists('impactDescription', data.esgSustainability?.sustainabilityImpactNotes);

  // Root Cause
  appendIfExists('rootCaseCategory', data.rootCause?.rootCauseCategory);
  appendIfExists('rootCauseDescription', data.rootCause?.rootCauseDescription);
  appendIfExists('supportingEvidence', data.rootCause?.supportingEvidence);

  // KRI
  appendIfExists('KRI', data.kri?.kriDescription);
  appendIfExists('currentValue', data.kri?.currentValue);
  appendIfExists('threshold', data.kri?.threshold);
  appendIfExists('thresholdLevel', data.kri?.alertLevel);

  // Governance & Approval
  appendIfExists('actionStatus', data.governance?.status);
  appendIfExists('versionNumber', data.governance?.versionNumber);
  appendIfExists('preparedBy', data.governance?.preparedBy);
  appendIfExists('dateRecorded', data.governance?.preparationDate);
  appendIfExists('Reviewer', data.governance?.reviewer);
  appendIfExists('reviewDate', data.governance?.reviewDate);

  return formData;
};
