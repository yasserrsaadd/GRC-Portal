import { create } from 'zustand';

export type AuditLogSeverity = 'low' | 'medium' | 'high';

export type AuditLogMetadataItem = {
  id: string;
  label: string;
  value: string;
  icon: 'user' | 'ticket' | 'ip' | 'system' | 'location' | 'severity';
  tone?: 'success' | 'warning' | 'danger';
};

export type AuditLogEntry = {
  id: string;
  actionType: string;
  entity: string;
  title: string;
  description: string;
  occurredAt: string;
  severity: AuditLogSeverity;
  actor: {
    name: string;
    role: string;
  };
  metadata: AuditLogMetadataItem[];
  highlight?: boolean;
};

type AuditLogState = {
  entries: AuditLogEntry[];
};

const INITIAL_ENTRIES: AuditLogEntry[] = [
  {
    id: 'entry-1',
    actionType: 'Role Management',
    entity: 'Super Admin',
    title: 'Role Modified: Super Admin',
    description:
      'John Doe added permission "Delete All Data" to Super Admin role. This is a critical permission that affects system integrity.',
    occurredAt: '2 hours ago',
    severity: 'high',
    actor: {
      name: 'John Doe',
      role: 'Admin',
    },
    metadata: [
      { id: 'meta-1', label: 'Admin', value: 'John Doe', icon: 'user' },
      { id: 'meta-2', label: 'Ticket', value: '#12345', icon: 'ticket' },
      { id: 'meta-3', label: 'IP', value: '192.168.1.100', icon: 'ip' },
      { id: 'meta-4', label: 'Severity', value: 'High', icon: 'severity', tone: 'danger' },
    ],
  },
  {
    id: 'entry-2',
    actionType: 'Role Management',
    entity: 'User',
    title: 'User Role Assignment',
    description:
      'Jane Smith assigned Controller role to Mike Brown. Previous role: Standard User. Assignment is temporary until 2025-07-01.',
    occurredAt: '5 hours ago',
    severity: 'medium',
    actor: {
      name: 'Jane Smith',
      role: 'Admin',
    },
    metadata: [
      { id: 'meta-1', label: 'Admin', value: 'Jane Smith', icon: 'user' },
      { id: 'meta-2', label: 'IP', value: '192.168.1.105', icon: 'ip' },
      { id: 'meta-3', label: 'Severity', value: 'Medium', icon: 'severity', tone: 'warning' },
    ],
  },
  {
    id: 'entry-3',
    actionType: 'Authentication',
    entity: 'User',
    title: 'Successful Login',
    description:
      'Sarah Johnson successfully logged in with Auditor role privileges. Session duration: 4 hours 23 minutes.',
    occurredAt: '1 day ago',
    severity: 'low',
    actor: {
      name: 'Sarah Johnson',
      role: 'User',
    },
    metadata: [
      { id: 'meta-1', label: 'User', value: 'Sarah Johnson', icon: 'user' },
      { id: 'meta-2', label: 'Location', value: 'New York, NY', icon: 'location' },
      { id: 'meta-3', label: 'IP', value: '74.125.23.106', icon: 'ip' },
      { id: 'meta-4', label: 'Severity', value: 'Low', icon: 'severity', tone: 'success' },
    ],
  },
  {
    id: 'entry-4',
    actionType: 'Authentication',
    entity: 'User',
    title: 'Failed Access Attempt',
    description:
      'Unknown user attempted to access financial reports without proper permissions. Access denied after 3 failed attempts.',
    occurredAt: '2 days ago',
    severity: 'high',
    actor: {
      name: 'Unknown',
      role: 'System',
    },
    metadata: [
      { id: 'meta-1', label: 'User', value: 'Unknown', icon: 'user' },
      { id: 'meta-2', label: 'IP', value: '185.220.100.240', icon: 'ip' },
      { id: 'meta-3', label: 'Severity', value: 'High', icon: 'severity', tone: 'danger' },
    ],
  },
  {
    id: 'entry-5',
    actionType: 'Policy Automation',
    entity: 'System',
    title: 'Permission Update',
    description:
      'System automatically revoked temporary "Approve High Value Transactions" permission from Manager role as per scheduled policy.',
    occurredAt: '3 days ago',
    severity: 'medium',
    actor: {
      name: 'Automated Policy',
      role: 'System',
    },
    metadata: [
      { id: 'meta-1', label: 'System', value: 'Automated Policy', icon: 'system' },
      { id: 'meta-2', label: 'Severity', value: 'Medium', icon: 'severity', tone: 'warning' },
    ],
  },
];

export const useAuditLogStore = create<AuditLogState>(() => ({
  entries: INITIAL_ENTRIES,
}));
