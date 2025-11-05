import { TabData } from '@/lib/types/board-governance.types';

export const committees = [
  { value: 'Audit Committee', label: 'Audit Committee' },
  { value: 'HR Committee', label: 'HR Committee' },
  { value: 'Operations Committee', label: 'Operations Committee' },
  { value: 'Governance Committee', label: 'Governance Committee' },
  { value: 'Finance Committee', label: 'Finance Committee' },
  { value: 'General Committee', label: 'General Committee' },
];

export const frequencyOptions = [
  { value: 'Weekly', label: 'Weekly' },
  { value: 'Biweekly', label: 'Biweekly' },
  { value: 'Monthly', label: 'Monthly' },
  { value: 'Bimonthly', label: 'Bimonthly' },
  { value: 'Quarterly', label: 'Quarterly' },
  { value: 'Semiannually', label: 'Semiannually' },
  { value: 'Annually', label: 'Annually' },
  { value: 'As Needed', label: 'As Needed' },
];

export const visibilityOptions = [
  { value: 'Public', label: 'Public' },
  { value: 'Internal', label: 'Internal' },
  { value: 'Confidential', label: 'Confidential' },
];

export const sampleChairs = ['Aya Marei', 'Ahmed Ali', 'Alaa Ahmed', 'Mohamed Hassan'];
export const sampleMembers = ['Aya Marei', 'Mohamed Ali', 'Alaa Mohamed', 'Mohamed Hassan'];

export const tabsData: TabData[] = [
  {
    id: 'board',
    title: 'Board of Directors',
    nextMeetingDate: 'June 15, 2025',
    meetings: [
      { year: '2025', date: 'June 15', title: 'Comp Meeting' },
      { year: '2025', date: 'March 20', title: 'Q1 Board Review' },
      { year: '2025', date: 'March 20', title: 'Q1 Board Review' },
      { year: '2025', date: 'March 20', title: 'Q1 Board Review' },
      { year: '2025', date: 'March 20', title: 'Q1 Board Review' },
      { year: '2025', date: 'March 20', title: 'Q1 Board Review' },
      { year: '2024', date: 'December 12', title: 'Annual Board' },
    ],
    governanceDocs: [{ title: 'Compensation Charter' }, { title: 'Executive Comp Policy' }],
  },
  {
    id: 'audit',
    title: 'Audit Committee',
    nextMeetingDate: 'June 15, 2025',
    meetings: [
      { year: '2025', date: 'June 15', title: 'Audit Meeting' },
      { year: '2025', date: 'April 10', title: 'Financial Audit' },
      { year: '2024', date: 'November 5', title: 'Year-End Audit' },
    ],
    governanceDocs: [{ title: 'Compensation Charter' }, { title: 'Executive Comp Policy' }],
  },
  {
    id: 'compensation',
    title: 'Compensation Committee',
    nextMeetingDate: 'June 22, 2025',
    meetings: [
      { year: '2025', date: 'June 22', title: 'Comp Meeting' },
      { year: '2025', date: 'March 15', title: 'Q1 Comp Review' },
      { year: '2024', date: 'December 10', title: 'Annual Comp' },
    ],
    governanceDocs: [{ title: 'Compensation Charter' }, { title: 'Executive Comp Policy' }],
  },
];
