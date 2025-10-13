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
export const PRIALIGNMENT = [
  {
    id: 0,
    title: 'Principle 1: ESG Integration',
    items: [
      'Incorporate ESG issues into investment analysis',
      'Address ESG issues in investment policy statements',
      'Support development of ESG-related tools and metrics',
    ],
  },
  {
    id: 1,
    title: 'Assessment Framework Benefits',
    items: [
      'Standardized ESG due diligence process',
      'Risk-based materiality assessment',
      'Regulatory compliance verification',
      'Value creation opportunity identification',
    ],
  },
];
export const environment = {
  id: 0,
  category: 'Environment Assessment - PRI Principle 1 Integration',
  description: 'ESG factors integrated into investment analysis and decision-making processes',
  topics: [
    {
      id: 0,
      title: 'Environmental Governance',
      criteria: [
        {
          id: 0,
          reference: 'E1.1',
          question:
            'Does the company have a comprehensive environmental policy that is board-approved and regularly reviewed?',
          subCriteria: 'Policy scope, board oversight, review frequency, stakeholder consultation',
          evidenceRequired: 'Environmental policy document, board minutes, review records',
          regulatoryReference: 'ISO 14001, EU Taxonomy Regulation',
          status: ['Medium Risk', 'High'],
          level: ['Initial Planning', 'In Development', 'Partially Implemented'],
          owner: ['Owner 1', 'Owner 2'],
        },
        {
          id: 1,
          reference: 'E1.2',
          question:
            'Is there a designated senior executive responsible for environmental matters with clear accountability?',
          subCriteria: 'Role definition, reporting lines, performance metrics, resources',
          evidenceRequired: 'Job descriptions, organizational charts, performance reviews',
          regulatoryReference: 'EU Corporate Sustainability Reporting Directive (CSRD)',
          status: ['Medium Risk', 'High'],
          level: ['Initial Planning', 'In Development', 'Partially Implemented'],
          owner: ['Owner 1', 'Owner 2'],
        },
      ],
    },
    {
      id: 0,
      title: 'Climate Risk Management',
      criteria: [
        {
          id: 0,
          reference: 'E2.1',
          question:
            'Has the company conducted climate risk assessments aligned with TCFD recommendations covering both physical and transition risks?',
          subCriteria:
            'Physical risk scenarios, transition risk pathways, financial impact quantification',
          evidenceRequired: 'TCFD report, scenario analysis, financial impact assessments',
          regulatoryReference: 'TCFD Recommendations, EU Taxonomy',
          status: ['Medium Risk', 'High'],
          level: ['Initial Planning', 'In Development', 'Partially Implemented'],
          owner: ['Owner 1', 'Owner 2'],
        },
        {
          id: 1,
          reference: 'E2.2',
          question:
            'Does the company have a science-based carbon reduction strategy with interim and long-term targets?',
          subCriteria: 'SBTi validation, target timeline, decoupling strategy, progress tracking',
          evidenceRequired: 'SBTi commitment letter, carbon reduction strategy, progress reports',
          regulatoryReference: 'Paris Agreement, SBTi Standard',
          status: ['Medium Risk', 'High'],
          level: ['Initial Planning', 'In Development', 'Partially Implemented'],
          owner: ['Owner 1', 'Owner 2'],
        },
      ],
    },
  ],
};
export const governance = {
  id: 0,
  category: 'Governance Assessment - PRI Principle 1 Integration',
  description: 'ESG factors integrated into investment analysis and decision-making processes',
  topics: [
    {
      id: 0,
      title: 'Board Governance',
      criteria: [
        {
          id: 0,
          reference: 'G1.1',
          question: 'Does the board have appropriate independence, diversity, and ESG expertise?',
          subCriteria:
            'Independent director ratio, diversity metrics, ESG competencies, tenure policies',
          evidenceRequired:
            'Board composition matrix, director biographies, competency assessments',
          regulatoryReference: 'Corporate governance codes, listing requirements',
          status: ['Medium Risk', 'High'],
          level: ['Initial Planning', 'In Development', 'Partially Implemented'],
          owner: ['Owner 1', 'Owner 2'],
        },
        {
          id: 1,
          reference: 'G1.2',
          question:
            'Is there dedicated board oversight of ESG matters through a committee or designated directors?',
          subCriteria: 'ESG committee charter, meeting frequency, reporting mechanisms, expertise',
          evidenceRequired: 'Committee charters, meeting minutes, ESG reports to board',
          regulatoryReference: 'Corporate governance best practices',
          status: ['Medium Risk', 'High'],
          level: ['Initial Planning', 'In Development', 'Partially Implemented'],
          owner: ['Owner 1', 'Owner 2'],
        },
      ],
    },
    {
      id: 0,
      title: 'Risk Management',
      criteria: [
        {
          id: 0,
          reference: 'G2.1',
          question:
            'Is there a comprehensive enterprise risk management framework that integrates ESG risks?',
          subCriteria:
            'Risk taxonomy, ESG risk identification, assessment methodology, mitigation strategies',
          evidenceRequired: 'ERM framework, risk registers, assessment reports, mitigation plans',
          regulatoryReference: 'COSO ERM Framework, ISO 31000',
          status: ['Medium Risk', 'High'],
          level: ['Initial Planning', 'In Development', 'Partially Implemented'],
          owner: ['Owner 1', 'Owner 2'],
        },
      ],
    },
  ],
};
export const social = {
  id: 0,
  category: 'Social Assessment - PRI Principle 1 Integration',
  description: 'ESG factors integrated into investment analysis and decision-making processes',
  topics: [
    {
      id: 0,
      title: 'Human Rights',
      criteria: [
        {
          id: 0,
          reference: 'S1.1',
          question:
            'Does the company have a comprehensive human rights policy covering all operations and supply chains?',
          subCriteria:
            'Policy scope, due diligence processes, grievance mechanisms, remedy procedures',
          evidenceRequired: 'Human rights policy, due diligence reports, grievance logs',
          regulatoryReference:
            'UN Guiding Principles on Business and Human Rights, ILO Core Conventions',
          status: ['Medium Risk', 'High'],
          level: ['Initial Planning', 'In Development', 'Partially Implemented'],
          owner: ['Owner 1', 'Owner 2'],
        },
        {
          id: 1,
          reference: 'S1.2',
          question:
            'Are there robust systems to prevent forced labor, child labor, and human trafficking across operations and supply chains?',
          subCriteria: 'Risk assessment, monitoring systems, supplier audits, corrective actions',
          evidenceRequired:
            'Risk assessments, audit reports, supplier agreements, training records',
          regulatoryReference: 'UK Modern Slavery Act, EU Due Diligence Directive',
          status: ['Medium Risk', 'High'],
          level: ['Initial Planning', 'In Development', 'Partially Implemented'],
          owner: ['Owner 1', 'Owner 2'],
        },
      ],
    },
    {
      id: 0,
      title: 'Diversity & Inclusion',
      criteria: [
        {
          id: 0,
          reference: 'S2.1',
          question:
            'Does the company have comprehensive diversity, equity, and inclusion (DEI) policies with measurable targets?',
          subCriteria:
            'DEI strategy, representation targets, pay equity analysis, inclusive culture programs',
          evidenceRequired:
            'DEI policy, representation data, pay equity reports, program documentation',
          regulatoryReference: 'EU Gender Pay Gap Directive, local anti-discrimination laws',
          status: ['Medium Risk', 'High'],
          level: ['Initial Planning', 'In Development', 'Partially Implemented'],
          owner: ['Owner 1', 'Owner 2'],
        },
      ],
    },
  ],
};
export const FORM_CARDS_DATA = [
  {
    title: 'Financial Analysis',
    data: [
      'Cost structure optimization',
      'Revenue enhancement opportunities',
      'Working capital efficiency',
    ],
  },
  {
    title: 'Operational Improvements',
    data: ['Process automation potential', 'Supply chain optimization', 'Technology upgrade ROI'],
  },
  {
    title: 'ESG Value Creation',
    data: ['Energy efficiency savings', 'Governance premium', 'Social impact monetization'],
  },
];

export const capabilities = [
  'Extract financial metrics and identify cost reduction opportunities',
  'Benchmark against industry peers for value creation potential',
  'Identify ESG improvements that drive financial returns',
  'Calculate ROI and payback periods for identified opportunities',
  'Prioritize value levers by impact and feasibility',
];

export const excludedSectors = [
  'Tobacco',
  'Adult Entertainment',
  'Weapons Manufacturing',
  'Gambling',
  'Fossil Fuels (Coal)',
  'Child Labor Industries',
  'Conflict Minerals',
];

export const ESGAnalysis = [
  {
    value: 'environmental',
    label: 'Environmental (Carbon footprint, resource usage, waste management)',
  },
  {
    value: 'social',
    label: 'Social (Labor practices, human rights, community impact)',
  },
  {
    value: 'governance',
    label: 'Governance (Board structure, executive compensation, ethics)',
  },
];

export const AiAnalysis = [
  'Sector exclusion screening against your criteria',
  'Supply chain risk assessment from public sources',
  'ESG compliance verification',
  'Red flag identification (governance, legal, operational)',
  'Preliminary value creation opportunity assessment',
];
