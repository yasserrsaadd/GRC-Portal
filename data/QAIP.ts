import type { MockDomain, MockStandard, Outcome } from '@/lib/types/qaip.types';

export const importData = [
  'Upload any standards framework (Excel, CSV, PDF)',
  'AI extraction and parsing of your documents',
  'Custom evidence mapping based on your content',
  'Organizational-specific templates',
  'Regulatory compliance support',
  'Industry-specific standard adaptation',
];

export const mockData: MockStandard[] = [
  {
    code: '1000',
    title: 'Purpose & Authority',
    description: 'Charter establishes IA purpose and authority',
    yourPractice:
      'Annual charter approved by Board. Updated quarterly. Includes regulatory compliance requirements for healthcare.',
    evidence: [],
    evidenceFile: null,
    evidenceUrl: '',
    rating: 'Conforms',
    notes: '',
  },
  {
    code: '1100',
    title: 'Independence & Objectivity',
    description: 'IA maintains independence and objectivity',
    yourPractice:
      'Chief Audit Executive reports functionally to Audit Committee and administratively to CEO. No management responsibilities.',

    evidence: [],
    evidenceFile: null,
    evidenceUrl: '',
    rating: 'Generally Conforms',
    notes: '',
  },
  {
    code: '2010',
    title: 'Planning',
    description: 'Risk-based plan established for audit activities',
    yourPractice: '',
    evidence: [],
    evidenceFile: null,
    evidenceUrl: '',
    rating: 'Not Assessed',
    notes: '',
  },
];

export const mockOutcomes: Outcome[] = [
  {
    id: 'outcome-a',
    name: 'Outcome A: Purpose and Mandate of Internal Audit',
    standards: [
      {
        code: '1',
        title: 'Primary purpose of internal audit',
        description:
          'Annual charter approved by Board. Updated quarterly. Includes regulatory compliance requirements for healthcare.',
        yourPractice:
          'Annual charter approved by Board. Updated quarterly. Includes regulatory compliance requirements for healthcare.',
        evidenceFile: null,
        evidenceUrl: '',
        rating: 'Not Assessed',
        notes: '',
      },
    ],
  },
  {
    id: 'outcome-b',
    name: 'Outcome B: Scope and priorities of internal audit',
    standards: [
      {
        code: '1',
        title: 'Risk-based approach to planning',
        description: 'Internal audit scope covers all organizational risks and controls',
        yourPractice:
          'Annual risk assessment conducted. Audit plan aligned with strategic objectives.',
        evidenceFile: null,
        evidenceUrl: '',
        rating: 'Not Assessed',
        notes: '',
      },
    ],
  },
  {
    id: 'outcome-c',
    name: 'Outcome C: Internal audit resources',
    standards: [
      {
        code: '1',
        title: 'Adequate resources and competencies',
        description: 'Internal audit has sufficient resources to fulfill its mandate',
        yourPractice:
          'Team of qualified professionals with relevant certifications and experience.',
        evidenceFile: null,
        evidenceUrl: '',
        rating: 'Not Assessed',
        notes: '',
      },
    ],
  },
];

export const mockDomains: MockDomain[] = [
  {
    id: 'domain-1',
    name: 'Domain I: Purpose and Positioning',
    standards: [
      {
        code: '1',
        title: 'Demonstrates Integrity',
        description: 'Honesty and Professional Courage',
        yourPractice:
          'Annual charter approved by Board. Updated quarterly. Includes regulatory compliance requirements for healthcare.',
        evidenceFile: null,
        evidenceUrl: '',
        rating: 'Not Assessed',
        notes: '',
      },
    ],
  },
  {
    id: 'domain-2',
    name: 'Domain II: Ethics and Professionalism',
    standards: [
      {
        code: '1000',
        title: 'Purpose & Authority',
        description: 'Charter establishes IA purpose and authority',
        yourPractice:
          'Annual charter approved by Board. Updated quarterly. Includes regulatory compliance requirements for healthcare.',
        evidenceFile: null,
        evidenceUrl: '',
        rating: 'Not Assessed',
        notes: '',
      },
    ],
  },
  {
    id: 'domain-3',
    name: 'Domain III: Governing the Internal Audit Function',
    standards: [
      {
        code: '1000',
        title: 'Purpose & Authority',
        description: 'Charter establishes IA purpose and authority',
        yourPractice:
          'Annual charter approved by Board. Updated quarterly. Includes regulatory compliance requirements for healthcare.',
        evidenceFile: null,
        evidenceUrl: '',
        rating: 'Not Assessed',
        notes: '',
      },
    ],
  },
];

export const GIASAssessments = [
  {
    id: '1',
    date: '2024-09-15',
    name: 'Q3 2024 GIAS Compliance Assessment',
  },
  {
    id: '2',
    date: '2024-06-10',
    name: 'Q2 2024 GIAS Compliance Assessment',
  },
  {
    id: '3',
    date: '2024-03-22',
    name: 'Q1 2024 GIAS Compliance Assessment',
  },
];

export const UKCodeAssessments = [
  {
    id: '1',
    date: '2024-08-20',
    name: 'Practice Standards Assessment - August 2024',
  },
  {
    id: '2',
    date: '2024-05-15',
    name: 'Practice Standards Assessment - May 2024',
  },
  {
    id: '3',
    date: '2024-02-10',
    name: 'Practice Standards Assessment - February 2024',
  },
];

export const GIASData = [
  'Complete IIA Global Internal Audit Standards 2025',
  'Complete UK Code of Practice Assessment',
  'Pre-mapped evidence requirements for each standard',
  'AI-powered compliance gap analysis',
  'Risk-based prioritization of implementation',
  'Quarterly compliance monitoring dashboard',
];

export const practiceData = [
  'Essential IIA Global Internal Audit Standards 2025',
  'Pre-mapped evidence requirements for each standard',
  'AI-powered compliance gap analysis',
  '75+ evidence templates (charters, policies, procedures)',
  'Risk-based prioritization of implementation',
  'Quarterly compliance monitoring dashboard',
];
