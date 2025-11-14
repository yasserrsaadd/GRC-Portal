import React from 'react';
import { Badge } from '@/components/ui/badge';
import { IoIosInformationCircleOutline } from 'react-icons/io';
import { TrendingUp } from 'lucide-react';
import { FaCheck, FaDollarSign, FaRegFileAlt } from 'react-icons/fa';
import { PiLeafThin } from 'react-icons/pi';
import RiskAssessmentForm from '@/components/iroSystem/assessment/RiskAssessmentForm';
import RiskEsgSustainabilityIndicatorsForm from '@/components/iroSystem/assessment/RiskEsgSustainabilityIndicatorsForm';
import RiskGovernanceApprovalForm from '@/components/iroSystem/assessment/RiskGovernanceApprovalForm';
import RiskIdentificationForm from '@/components/iroSystem/assessment/RiskIdentificationForm';
import RiskImpactContextForm from '@/components/iroSystem/assessment/RiskImpactContextForm';
import RiskIndicatorKriForm from '@/components/iroSystem/assessment/RiskIndicatorKriForm';
import RiskRootCauseForm from '@/components/iroSystem/assessment/RiskRootCauseForm';
import RiskTreatmentStrategyForm from '@/components/iroSystem/assessment/RiskTreatmentStrategyForm';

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
    icon: <IoIosInformationCircleOutline size={19} />,
    badge: <Badge className="bg-danger-active">Required</Badge>
  },
  {
    id: 'assessment',
    title: 'Risk Assessment',
    component: <RiskAssessmentForm disabled={isViewMode} />,
    required: true,
    icon: <TrendingUp size={19} />,
    badge: <Badge className="bg-danger-active">Required</Badge>
  },
  {
    id: 'treatment',
    title: 'Risk Treatment Strategy',
    component: <RiskTreatmentStrategyForm disabled={isViewMode} />,
    required: true,
    icon: <FaCheck size={19} />,
    badge: <Badge className="bg-danger-active">Required</Badge>
  },
  {
    id: 'impact',
    title: 'Impact Context',
    component: <RiskImpactContextForm disabled={isViewMode} />,
    required: false,
    icon: <FaDollarSign size={19} />,
    badge: <span className="text-xs text-text-muted">Optional</span>
  },
  {
    id: 'esg',
    title: 'ESG / Sustainability Indicators',
    component: <RiskEsgSustainabilityIndicatorsForm disabled={isViewMode} />,
    required: false,
    icon: <PiLeafThin size={20} />,
    badge: <Badge className="text-xs bg-success">For ESG risks only</Badge>
  },
  {
    id: 'rootcause',
    title: 'Root Cause & Context',
    component: <RiskRootCauseForm disabled={isViewMode} />,
    required: false,
    icon: <IoIosInformationCircleOutline size={19} />,
    badge: <span className="text-xs text-text-muted">Optional</span>
  },
  {
    id: 'kri',
    title: 'Key Risk Indicator (KRI)',
    component: <RiskIndicatorKriForm disabled={isViewMode} />,
    required: false,
    icon: <TrendingUp size={19} />,
    badge: <span className="text-xs text-text-muted">Optional</span>
  },
  {
    id: 'governance',
    title: 'Governance & Approval',
    component: <RiskGovernanceApprovalForm disabled={isViewMode} />,
    required: true,
    icon: <FaRegFileAlt size={19} />,
    badge: null
  }
];
