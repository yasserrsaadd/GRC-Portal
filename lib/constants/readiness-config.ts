export const ReadinessLevel = [
  {
    id: 1,
    level: 'Not Started',
    bg: '#FEE2E2',
    text: '#991B1B',
    border: '#FCA5A5',
  },
  {
    id: 2,
    level: 'Initial Planning',
    bg: '#FEF3C7',
    text: '#92400E',
    border: '#FCD34D',
  },
  {
    id: 3,
    level: 'In Development',
    bg: '#DBEAFE',
    text: '#1E40AF',
    border: '#93C5FD',
  },
  {
    id: 4,
    level: 'Partially Implemented',
    bg: '#E0E7FF',
    text: '#4338CA',
    border: '#A5B4FC',
  },
  {
    id: 5,
    level: 'Fully Implemented',
    bg: '#D1FAE5',
    text: '#065F46',
    border: '#6EE7B7',
  },
  {
    id: 6,
    level: 'Not Applicable',
    bg: '#F3F4F6',
    text: '#374151',
    border: '#D1D5DB',
  },
];

export const readinessColorMap: Record<string, { bg: string; text: string; border: string }> = {
  'Not Started': {
    bg: '#FEE2E2',
    text: '#991B1B',
    border: '#FCA5A5',
  },
  'Initial Planning': {
    bg: '#FEF3C7',
    text: '#92400E',
    border: '#FCD34D',
  },
  'In Development': {
    bg: '#DBEAFE',
    text: '#1E40AF',
    border: '#93C5FD',
  },
  'Partially Implemented': {
    bg: '#E0E7FF',
    text: '#4338CA',
    border: '#A5B4FC',
  },
  'Fully Implemented': {
    bg: '#D1FAE5',
    text: '#065F46',
    border: '#6EE7B7',
  },
  'Not Applicable': {
    bg: '#F3F4F6',
    text: '#374151',
    border: '#D1D5DB',
  },
};
