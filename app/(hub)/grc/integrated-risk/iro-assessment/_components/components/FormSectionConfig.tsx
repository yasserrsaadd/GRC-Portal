import RiskAssessmentForm from '@/components/iroSystem/assessment/RiskAssessmentForm';
import RiskEsgSustainabilityIndicatorsForm from '@/components/iroSystem/assessment/RiskEsgSustainabilityIndicatorsForm';
import RiskGovernanceApprovalForm from '@/components/iroSystem/assessment/RiskGovernanceApprovalForm';
import RiskIdentificationForm from '@/components/iroSystem/assessment/RiskIdentificationForm';
import RiskImpactContextForm from '@/components/iroSystem/assessment/RiskImpactContextForm';
import RiskIndicatorKriForm from '@/components/iroSystem/assessment/RiskIndicatorKriForm';
import RiskRootCauseForm from '@/components/iroSystem/assessment/RiskRootCauseForm';
import RiskTreatmentStrategyForm from '@/components/iroSystem/assessment/RiskTreatmentStrategyForm';
import { Badge } from '@/components/ui/badge';
import { TrendingUp } from 'lucide-react';
import React from 'react';
import { FaCheck, FaDollarSign, FaRegFileAlt } from 'react-icons/fa';
import { IoIosInformationCircleOutline } from 'react-icons/io';
import { PiLeafThin } from 'react-icons/pi';

export interface FormSection {
  id: string;
  title: string;
  component: React.ReactNode;
  required: boolean;
  icon: React.ReactNode;
  badge: React.ReactNode;
}

/**
 * Generate form sections configuration
 */
export const getFormSections = (isViewMode: boolean): FormSection[] => [
  {
    id: 'identification',
    title: 'Risk Identification',
    component: <RiskIdentificationForm disabled={isViewMode} />,
    required: true,
    icon: <IoIosInformationCircleOutline className="text-xl ml-2" />,
    badge: <Badge className="bg-danger/15 text-danger">Required</Badge>,
  },
  {
    id: 'assessment',
    title: 'Risk Assessment',
    component: <RiskAssessmentForm disabled={isViewMode} />,
    required: true,
    icon: <TrendingUp className="text-2\xl ml-2"/>,
    badge: <Badge className="bg-danger/15 text-danger">Required</Badge>,
  },
  {
    id: 'treatment',
    title: 'Risk Treatment Strategy',
    component: <RiskTreatmentStrategyForm disabled={isViewMode} />,
    required: true,
    icon: <FaCheck className="text-xl ml-2"/>,
    badge: <Badge className="bg-danger/15 text-danger">Required</Badge>,
  },
  {
    id: 'impact',
    title: 'Impact Context',
    component: <RiskImpactContextForm disabled={isViewMode} />,
    required: false,
    icon: <FaDollarSign className="text-xl ml-2"/>,
    badge: <Badge className="bg-info/15 text-info">Optional</Badge>,
  },
  {
    id: 'esg',
    title: 'ESG / Sustainability Indicators',
    component: <RiskEsgSustainabilityIndicatorsForm disabled={isViewMode} />,
    required: false,
    icon: <PiLeafThin className="text-xl ml-2" />,
    badge: <Badge className="bg-success/15 text-success">For ESG risks only</Badge>,
  },
  {
    id: 'rootcause',
    title: 'Root Cause & Context',
    component: <RiskRootCauseForm disabled={isViewMode} />,
    required: false,
    icon: <IoIosInformationCircleOutline className="text-xl ml-2"/>,
    badge: <Badge className="bg-info/15 text-info">Optional</Badge>,
  },
  {
    id: 'kri',
    title: 'Key Risk Indicator (KRI)',
    component: <RiskIndicatorKriForm disabled={isViewMode} />,
    required: false,
    icon: <TrendingUp className="text-xl ml-2"/>,
    badge: <Badge className="bg-info/15 text-info">Optional</Badge>,
  },
  {
    id: 'governance',
    title: 'Governance & Approval',
    component: <RiskGovernanceApprovalForm disabled={isViewMode} />,
    required: true,
    icon: <FaRegFileAlt className="text-2xl ml-2"/>,
    badge: null,
  },
];
