import { Standard } from "@/lib/types/qaip.types";


export const data = [
  'Upload any standards framework (Excel, CSV, PDF)',
  'AI extraction and parsing of your documents',
  'Custom evidence mapping based on your content',
  'Organizational-specific templates',
  'Regulatory compliance support',
  'Industry-specific standard adaptation',
];

export const mockData: Standard[] = [
  {
    code: '1000',
    title: 'Purpose & Authority',
    description: 'Charter establishes IA purpose and authority',
    yourPractice:
      'Annual charter approved by Board. Updated quarterly. Includes regulatory compliance requirements for healthcare.',
    evidenceFile: null,
    evidenceUrl: '',
    rating: 'Confirms',
    notes: '',
  },
  {
    code: '1100',
    title: 'Independence & Objectivity',
    description: 'IA maintains independence and objectivity',
    yourPractice:
      'Chief Audit Executive reports functionally to Audit Committee and administratively to CEO. No management responsibilities.',
    evidenceFile: null,
    evidenceUrl: '',
    rating: 'Generally',
    notes: '',
  },
  {
    code: '2010',
    title: 'Planning',
    description: 'Risk-based plan established for audit activities',
    yourPractice: '',
    evidenceFile: null,
    evidenceUrl: '',
    rating: 'Not Assessed',
    notes: '',
  },
];
