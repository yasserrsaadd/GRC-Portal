'use client';
import { Button } from '@/components/common';
import GlobalAccordion from '@/components/globalAccordion/GlobalAccordion';
import RiskAssessmentForm from '@/components/iroSystem/assessment/RiskAssessmentForm';
import RiskEsgSustainabilityIndicatorsForm from '@/components/iroSystem/assessment/RiskEsgSustainabilityIndicatorsForm';
import RiskGovernanceApprovalForm from '@/components/iroSystem/assessment/RiskGovernanceApprovalForm';
import RiskIdentificationForm from '@/components/iroSystem/assessment/RiskIdentificationForm';
import RiskImpactContextForm from '@/components/iroSystem/assessment/RiskImpactContextForm';
import RiskIndicatorKriForm from '@/components/iroSystem/assessment/RiskIndicatorKriForm';
import RiskRootCauseForm from '@/components/iroSystem/assessment/RiskRootCauseForm';
import RiskSystemRelationships from '@/components/iroSystem/assessment/RiskSystemRelationships';
import RiskTreatmentStrategyForm from '@/components/iroSystem/assessment/RiskTreatmentStrategyForm';
import { Badge } from '@/components/ui/badge';
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { AiOutlineSave } from 'react-icons/ai';
import { BiHistory } from 'react-icons/bi';
import { FaCheck, FaDollarSign, FaRegFileAlt } from 'react-icons/fa';
import { IoIosInformationCircleOutline } from 'react-icons/io';
import { LuCalculator, LuEye } from 'react-icons/lu';
import { PiLeafThin } from 'react-icons/pi';
import { convertToFormData } from './helperFunctions';
import { IROAssessmentFormData, iroAssessmentFormSchema } from './riskFormSchema';

interface HeatMapCell {
  likelihood: number;
  impact: number;
  score: number;
  count: number;
  riskIds: string[];
}

const RiskForm = ({
  mode,
  riskId,
}: {
  mode: 'view' | 'edit' | 'add';
  riskId: string | undefined;
}) => {
  const [risks, setRisks] = useState<IRisk[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const { addAlert } = useAlert();
  const router = useRouter();

  // Initialize React Hook Form
  const methods = useForm<IROAssessmentFormData>({
    resolver: zodResolver(iroAssessmentFormSchema),
    mode: 'onChange',
    defaultValues: {
      identification: {
        riskId: '',
        riskEvent: '',
        riskDescription: '',
        riskCategory: '',
        riskOwner: '',
        division: '',
        dateIdentified: '',
      },
      assessment: {
        likelihood: '',
        impactSeverity: '',
        controlEffectiveness: '',
        riskVelocity: '',
      },
      treatment: {
        responseStrategy: '',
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
        esgDimension: '',
        esgSubCategory: '',
        valueChainPosition: '',
        sustainabilityImpactNotes: '',
      },
      rootCause: {
        rootCauseCategory: '',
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
        status: '',
        versionNumber: '',
        preparedBy: '',
        preparationDate: '',
        reviewer: '',
        reviewDate: '',
      },
    },
  });

  const isViewMode = mode === 'view';

  // Get all risks
  const getRisks = async () => {
    setLoading(true);
    try {
      const res = await Requests.S3.getAllRisks('');
      console.log('🚀 ~ getRisks ~ res:', res);
      if (res) {
        setRisks(res);
      }
    } catch (er) {
      addAlert({
        title: 'An error occurred. Please try again.',
        type: 'error',
        duration: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRisks();
  }, []);

  // Load existing risk data if in edit or view mode
  useEffect(() => {
    if (riskId && riskId !== 'add-risk-form' && mode !== 'add') {
      loadRiskData(riskId);
    }
  }, [riskId, mode]);

  const loadRiskData = async (id: string) => {
    setLoading(true);
    try {
      const risk: IRisk = await Requests.S3.getRiskById(id);
      console.log('🚀 ~ loadRiskData ~ risk:', risk);

      // Check if the API returned an error or null/undefined
      if (!risk || risk.error || !risk._id) {
        addAlert({
          title: 'Risk not found',
          type: 'error',
          duration: 3000,
        });
        router.push('/grc/integrated-risk/iro-assessment');
        return;
      }

      methods.reset({
        identification: {
          riskId: risk?.riskId || '',
          riskEvent: risk?.event || '',
          riskDescription: '', // add description
          riskCategory: '', // add category
          riskOwner: risk?.riskOwner.split(';')[0] || '',
          division: '', // add division
          dateIdentified: '', // add date identified
        },
        assessment: {
          likelihood: risk?.likelihoodId?.value?.toString() || '',
          impactSeverity: risk?.impactSeverity?.value?.toString() || '',
          controlEffectiveness: risk?.controlEffectiveness?.toString() || '',
          riskVelocity: '', // add risk velocity
        },
        treatment: {
          responseStrategy: '', // add response strategy
          targetResidualRisk: risk?.residualRisk?.toString() || '',
          treatmentJustification: '', // add treatment justification
          nextReviewDate: '', // add next review date
        },
        impactContext: {
          financialImpact: '', // add financial impact
          strategicObjective: risk?.financialImpactType || '', // dose this right?
          operationalImpact: '', // add operational impact
          stakeholderImpact: risk?.affectedStakeholders?.join(', ') || '', // add stakeholder impact
        },
        esgSustainability: {
          esgDimension: '', // add esg dimension
          esgSubCategory: '', // add esg sub category
          valueChainPosition: '', // add value chain position
          sustainabilityImpactNotes: '', // add sustainability impact notes
        },
        rootCause: {
          rootCauseCategory: '', // add root cause category
          rootCauseDescription: '', // add root cause description
          supportingEvidence: '', // add supporting evidence
        },
        kri: {
          kriDescription: '', // add kri description
          currentValue: '', // add current value
          threshold: '', // add threshold
          alertLevel: '', // add alert level
        },
        governance: {
          status: risk?.actionStatus || '', // check this
          versionNumber: '', // add version number
          preparedBy: '', // add prepared by
          preparationDate: '', // add preparation date
          reviewer: '', // add reviewer
          reviewDate: '', // add review date
        },
      });
    } catch (error) {
      console.error('Error loading risk:', error);
      addAlert({
        title: 'Failed to load risk data',
        type: 'error',
        duration: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: IROAssessmentFormData) => {
    console.log('Form submitted:', data);

    let newdata;
    if (mode === 'edit' && riskId) {
      newdata = {
        // Risk Data
        riskDescription: data.identification.riskDescription,
        event: data.identification.riskEvent,
        KRI: data.kri?.kriDescription,
        threshold: data.kri?.threshold,
        thresholdLevel: data.kri?.alertLevel,
        frequency: data.assessment.riskVelocity, // or another field if exists
        riskOwner: data.identification.riskOwner,
        division: data.identification.division,
        likelihoodId: data.assessment.likelihood,
        impactSeverity: data.assessment.impactSeverity,
        consequences: '', // add if exists in schema
        inherentRisk: '', // add if exists in schema
        controlEffectiveness: data.assessment.controlEffectiveness,
        residualRisk: data.treatment.targetResidualRisk,
        riskResponse: data.treatment.responseStrategy,
        trend: '', // add if exists in schema

        // Financial Data
        financialImpactType: data.impactContext?.strategicObjective,
        financialExposure: data.impactContext?.financialImpact,
        financialImpactTimeframe: '', // add if exists in schema
        affectedStakeholders:
          data.impactContext?.stakeholderImpact
            ?.split(',')
            .map((s) => s.trim())
            .filter((s) => s) || [],
        reputationalImpact: '', // add if exists in schema
        financialExposureDescription: '', // add if exists in schema
        opportunityDescription: '', // add if exists in schema
        category: data.identification.riskCategory,
        value: data.kri?.currentValue,

        // Impact Data
        esgImpactDomain: data.esgSustainability?.esgDimension,
        valueChainScope:
          data.esgSustainability?.valueChainPosition
            ?.split(',')
            .map((s) => s.trim())
            .filter((s) => s) || [],
        impactDescription: data.esgSustainability?.sustainabilityImpactNotes,
        rootCaseCategory: data.rootCause?.rootCauseCategory,
        impactType: '', // add if exists in schema
        impactOnSDG: [], // add if exists in schema
        exposureLevel: '', // add if exists in schema
        actionStatus: data.governance?.status,
        progressTracking: '', // add if exists in schema

        // Notes Data
        attachment: [], // add if exists in schema
        alignsWithRiskAppetite: '', // add if exists in schema
        preparedBy: data.governance?.preparedBy,
        Reviewer: data.governance?.reviewer,
        dateRecorded: data.governance?.preparationDate,
        comments: '', // add if exists in schema
      };
    }
    setLoading(true);
    try {
      if (mode === 'edit' && riskId) {
        const formData = convertToFormData(data);
        await Requests.S3.updateRisk(riskId, formData);
      } else {
        const formData = convertToFormData(data);
        await Requests.S3.createRisk(formData);
      }

      addAlert({
        title: mode === 'edit' ? 'Risk updated successfully' : 'Risk saved successfully',
        type: 'success',
        duration: 5000,
      });
      router.push('/grc/integrated-risk/iro-assessment');
    } catch (error) {
      addAlert({
        title: 'Failed to save risk',
        type: 'error',
        duration: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  const onSaveDraft = async () => {
    const data = methods.getValues();
    console.log('Saving draft:', data);
    // TODO: Implement draft save logic
    addAlert({
      title: 'Draft saved',
      type: 'success',
      duration: 3000,
    });
  };
  // Calculate heat map data
  const heatMapData: HeatMapCell[] = [];
  for (let likelihood = 5; likelihood >= 1; likelihood--) {
    for (let impact = 1; impact <= 5; impact++) {
      const score = likelihood * impact;
      const risksInCell = risks.filter(
        (r) => r.likelihoodId.value === likelihood && r.impactSeverity.value === impact,
      );
      heatMapData.push({
        likelihood,
        impact,
        score,
        count: risksInCell.length,
        riskIds: risksInCell.map((r) => r.riskId),
      });
    }
  }

  const getCellColor = (score: number): string => {
    if (score <= 3) return 'bg-success-muted';
    if (score <= 6) return 'bg-warning-muted';
    if (score <= 12) return 'bg-warning-hover';
    return 'bg-danger-muted';
  };
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="border-2 border-border-strong rounded-xl shadow-sm p-4 space-y-7"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Impact, Risk & Opportunity (IRO) Assessment</h2>
          <div className="flex gap-2 items-center">
            <Button
              type="button"
              className="flex items-center gap-1 border border-border-strong shadow-sm rounded px-3 py-1.5 text-sm text-text-muted hover:bg-bg-2 transition"
            >
              <BiHistory size={19} />
              View Change History
            </Button>
            <Button
              type="submit"
              disabled={loading || isViewMode}
              className="flex items-center gap-2 bg-primary text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <AiOutlineSave size={19} />
              {loading ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>

        {/* Live Risk Calculation Widget */}
        <div className="border border-border-strong rounded-lg p-4 shadow-sm space-y-7">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold flex items-center gap-1">
              <LuCalculator />
              Live Risk Calculation
            </h3>
            <Button className="flex items-center gap-2 text-xs text-primary hover:underline focus:outline-none">
              <LuEye /> Hide Metrics
            </Button>
          </div>
          <div className="flex gap-2">
            {/* Inherent Risk */}
            <div className="flex-1 bg-info/20 rounded-lg border border-border-strong px-5 py-3 flex flex-col justify-between min-w-[220px]">
              <span className="text-xs font-medium text-info mb-2">
                Inherent Risk (Before Controls)
              </span>
              <div className="flex items-center gap-4 justify-between">
                <div>
                  <div className="text-3xl leading-tight font-bold text-info mb-1">9</div>
                  <div className="text-[11px]">Likelihood (3) × Impact (3)</div>
                </div>
                <span className="text-info text-lg font-semibold">High</span>
              </div>
            </div>
            {/* Residual Risk */}
            <div className="flex-1 rounded-lg border border-border-strong bg-warning/20 px-5 py-3 flex flex-col justify-between min-w-[220px]">
              <span className="text-xs font-medium text-warning mb-2">
                Residual Risk (After Controls)
              </span>
              <div className="flex items-center gap-4 justify-between">
                <div>
                  <div className="text-3xl leading-tight font-bold text-warning mb-1">5</div>
                  <div className="text-[11px]">Control Effectiveness: 2/3</div>
                </div>
                <span className="text-warning text-lg font-semibold">Medium</span>
              </div>
            </div>
          </div>
          <div className="flex items-start gap-4 shadow-lg border-2 border-border-muted rounded-xl p-3">
            {/* Heat Map Grid */}
            <div className="flex-1">
              <h4 className="font-semibold text-xl mb-2">5×5 Risk Matrix Reference</h4>
              <div className="grid grid-cols-5 gap-3">
                {/* Grid rows */}
                {[5, 4, 3, 2, 1].map((likelihood) => (
                  <React.Fragment key={likelihood}>
                    {[1, 2, 3, 4, 5].map((impact) => {
                      const cell = heatMapData.find(
                        (d) => d.likelihood === likelihood && d.impact === impact,
                      );
                      return (
                        <div
                          key={`${likelihood}-${impact}`}
                          className={`aspect-square w-40 h-36 mx-auto rounded ${getCellColor(cell?.score ?? 0)} flex flex-col items-center justify-center cursor-pointer transition-all`}
                          title={`Score: ${cell?.score ?? '-'} | ${cell?.count ?? 0} risk(s)`}
                        >
                          <div className="text-2xl font-bold">{cell?.score ?? 0}</div>
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
              <div className="mt-4 text-center mb-2 text-lg text-text-muted font-medium">
                Current Selection: Likelihood 3 &times; Impact 3 = 9
              </div>
            </div>
          </div>
        </div>

        <GlobalAccordion
          withBorder="border-2 border-border-muted p-1 rounded-xl"
          title={
            <h3 className="flex items-center gap-3">
              <IoIosInformationCircleOutline size={19} />
              Risk Identification <Badge className="bg-danger-active">Required</Badge>
            </h3>
          }
        >
          <RiskIdentificationForm disabled={isViewMode} />
        </GlobalAccordion>

        <GlobalAccordion
          withBorder="border-2 border-border-muted p-1 rounded-xl"
          title={
            <h3 className="flex items-center gap-3">
              <TrendingUp size={19} />
              Risk Assessment <Badge className="bg-danger-active">Required</Badge>
            </h3>
          }
        >
          <RiskAssessmentForm disabled={isViewMode} />
        </GlobalAccordion>

        <GlobalAccordion
          withBorder="border-2 border-border-muted p-1 rounded-xl"
          title={
            <h3 className="flex items-center gap-3">
              <FaCheck size={19} />
              Risk Treatment Strategy <Badge className="bg-danger-active">Required</Badge>
            </h3>
          }
        >
          <RiskTreatmentStrategyForm disabled={isViewMode} />
        </GlobalAccordion>

        <GlobalAccordion
          withBorder="border-2 border-border-muted p-1 rounded-xl"
          title={
            <h3 className="flex items-center gap-3">
              <FaDollarSign size={19} />
              Impact Context <span className="text-xs text-text-muted">Optional</span>
            </h3>
          }
        >
          <RiskImpactContextForm disabled={isViewMode} />
        </GlobalAccordion>

        <GlobalAccordion
          withBorder="border-2 border-border-muted p-1 rounded-xl"
          title={
            <h3 className="flex items-center gap-3">
              <PiLeafThin size={20} />
              ESG / Sustainability Indicators{' '}
              <Badge className="text-xs bg-success">For ESG risks only</Badge>
            </h3>
          }
        >
          <RiskEsgSustainabilityIndicatorsForm disabled={isViewMode} />
        </GlobalAccordion>

        <GlobalAccordion
          withBorder="border-2 border-border-muted p-1 rounded-xl"
          title={
            <h3 className="flex items-center gap-3">
              <IoIosInformationCircleOutline size={19} />
              Root Cause & Context <span className="text-xs text-text-muted">Optional</span>
            </h3>
          }
        >
          <RiskRootCauseForm disabled={isViewMode} />
        </GlobalAccordion>

        <GlobalAccordion
          withBorder="border-2 border-border-muted p-1 rounded-xl"
          title={
            <h3 className="flex items-center gap-3">
              <TrendingUp size={19} />
              Key Risk Indicator (KRI) <span className="text-xs text-text-muted">Optional</span>
            </h3>
          }
        >
          <RiskIndicatorKriForm disabled={isViewMode} />
        </GlobalAccordion>

        <RiskSystemRelationships />

        <GlobalAccordion
          withBorder="border-2 border-border-muted p-1 rounded-xl"
          title={
            <h3 className="flex items-center gap-3">
              <FaRegFileAlt size={19} />
              Governance & Approval
            </h3>
          }
        >
          <RiskGovernanceApprovalForm disabled={isViewMode} />
        </GlobalAccordion>

        <div>attachments</div>

        <div className="space-y-2">
          <h2 className="flex justify-between text-xl items-center">
            Version History
            <Badge className="bg-success">Current: v1.0</Badge>
          </h2>
          <div className="bg-success/10 p-3 flex justify-between text-sm items-center rounded-xl">
            <span>
              <span className="font-semibold">v1.0 (Current)</span> &mdash; Created by Sarah Johnson
            </span>
            <span>19-Oct-2023</span>
          </div>
        </div>

        <div className="flex gap-3 mt-6 justify-end">
          <Button
            type="button"
            onClick={() => window.history.back()}
            className="px-6 py-2 rounded-md bg-bg-4 text-text-muted cursor-pointer hover:bg-warning/20 transition font-medium"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={onSaveDraft}
            disabled={loading || isViewMode}
            className="px-6 py-2 rounded-md border-2 border-primary text-primary font-medium transition hover:bg-primary/10 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save as Draft
          </Button>
          <Button
            type="submit"
            disabled={loading || isViewMode}
            className="flex items-center gap-2 px-6 py-2 rounded-md bg-primary text-white font-medium transition hover:bg-primary/70 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <AiOutlineSave size={19} />
            {loading ? 'Submitting...' : 'Submit for Review'}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

export default RiskForm;
