export const PRIDDItems = [
  'AI-Native Pre-Investment Screening',
  'AI Value Creation Analysis',
  'PRI-Aligned Due Diligence Assessment',
  'Comprehensive Analysis and Audit-Ready Documentation',
];
export const ESGDDItems = [
  'Customisable scoring methodology',
  'Portfolio company assessment',
  'Automated tracking of corrective actions',
  'Exportable outputs for stakeholder submissions',
];
export const HumanRightsItems = [
  'Guided impact assessment',
  'Value chain risk mapping and prioritisation',
  'Automated tracking of corrective actions',
  'Document management capabilities',
];
export const BOARD_DATA = [
  {
    title: 'Total Screenings',
    number: 2,
  },
  {
    title: 'Low Risk',
    number: 1,
  },
  {
    title: 'High Risk',
    number: 1,
  },
];
export const SCREENING_CARDS = [
  {
    id: 0,
    name: 'Investment opportunity name 1',
    score: 8.5,
    category: 'Pre-Investment',
    priority: 'Low Risk',
    sector: 'Technology',
    recommendation: 'Proceed to due diligence',
    greenFlags: ['Strong governance structure', 'Clean supply chain', 'ESG-compliant operations'],
    date: '2024-08-02',
    details: [
      'Sector compliance verified',
      'Supply chain assessment completed',
      'Financial metrics analyzed',
      'ESG risk factors evaluated',
    ],
    steps: [
      'Proceed to due diligence phase',
      'Request additional documentation',
      'Schedule management presentation',
    ],
  },
  {
    id: 1,
    name: 'Investment opportunity name 2',
    score: 8.5,
    category: 'Pre-Investment',
    priority: 'High Risk',
    sector: 'Technology',
    recommendation: 'Proceed to due diligence',
    greenFlags: ['Strong governance structure', 'Clean supply chain', 'ESG-compliant operations'],
    date: '2024-08-01',
    details: [
      'Sector compliance verified',
      'Supply chain assessment completed',
      'Financial metrics analyzed',
      'ESG risk factors evaluated',
    ],
    steps: [
      'Proceed to due diligence phase',
      'Request additional documentation',
      'Schedule management presentation',
    ],
  },
];
export const ValueData = [
  {
    label: 'Total Value Potential',
    value: '4.2M',
    icon: 'AiOutlineLineChart',
    color: '#34C759',
    cur: '€',
  },
  {
    label: 'Active Analyses',
    value: '1',
    icon: 'CgFileDocument',
    color: '#0088FF',
    cur: '',
  },
  {
    label: 'Avg AI Score',
    value: '7.2',
    icon: 'AiOutlineCheckCircle',
    color: '#6155F5',
    cur: '',
  },
  {
    label: 'High Value Deals',
    value: '1',
    icon: 'BsStars',
    color: '#C33729',
    cur: '',
  },
];
export const ANALYSIS_CARDS = [
  {
    id: 0,
    title: 'GreenManufacturing Ltd',
    score: 7.2,
    category: 'Due Diligence',
    priority: 'Medium Risk',
    sector: 'Manufacturing',
    valuePotential: '€4.2M',
    recommendation: 'Strong value creation potential identified',
    valueCreationLevers: [
      {
        id: 0,
        name: 'Energy Efficiency',
        timeFrame: '12 months',
        potentialValue: '€1.2M',
      },
      {
        id: 1,
        name: 'Supply Chain Optimization',
        timeFrame: '18 month',
        potentialValue: '€1.8M',
      },
      {
        id: 2,
        name: 'Governance Enhancement',
        timeFrame: '6 month',
        potentialValue: '€1.2M',
      },
    ],
    date: '2024-08-01',
    details: [
      'Sector compliance verified',
      'Supply chain assessment completed',
      'Financial metrics analyzed',
      'ESG risk factors evaluated',
    ],
    steps: [
      'Proceed to due diligence phase',
      'Request additional documentation',
      'Schedule management presentation',
    ],
  },
];
export const PRI_CARDS_DATA = [
  { id: 0, label: 'Total Assessments', value: 10 },
  { id: 1, label: 'Completed', value: 2 },
  { id: 2, label: 'In Progress', value: 6 },
  { id: 3, label: 'Not Started', value: 2 },
];
export const DATA_EXPORT = [
  {
    title: '2025 PRI Reporting Framework',
    data: [
      'Senior Leadership Statement (SLS)',
      'Policy, Governance & Strategy (PGS)',
      'Investment & Stewardship Activities',
      'Sustainability Outcomes (SO)',
      'Other RI Reporting Obligations (ORO)',
    ],
  },
  {
    title: 'Export Options',
    data: [
      'Anonymized assessment data',
      'Financial correlation metrics',
      'Value creation opportunities',
      'Benchmark comparison data',
    ],
  },
];

export const alignmentStatus = [
  { label: 'ESG Integration Score:', value: '85%' },
  { label: 'Policy Coverage:', value: 'Comprehensive' },
  { label: 'Data Quality:', value: 'High' },
];