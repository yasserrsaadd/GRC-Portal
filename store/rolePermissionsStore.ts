import { create } from 'zustand';

import {
    buildStateFromEnabled,
    collectLeafMeta,
} from '@/lib/utils/permission-helpers';
import type { PermissionNode, RoleDefinition } from '@/types/permissions';

type RolePermissionsState = {
  permissionTree: PermissionNode[];
  roles: RoleDefinition[];
  setRoles: (roles: RoleDefinition[]) => void;
  updateRolePermissionState: (
    roleId: string,
    permissionState: Record<string, boolean>,
  ) => void;
};

const PERMISSION_TREE_DATA: PermissionNode[] = [
  {
    id: 'document-management',
    label: 'Document Management',
    iconName: 'FiFolder',
    children: [
      {
        id: 'docvault',
        label: 'DocVault',
        iconName: 'FiHardDrive',
        children: [
          { id: 'view-documents', label: 'View Documents', iconName: 'FiFileText' },
          { id: 'manage-documents', label: 'Manage Documents', iconName: 'FiFileText' },
          { id: 'view-confidential-documents', label: 'View Confidential Documents', iconName: 'FiFileText' },
          { id: 'manage-confidential-documents', label: 'Manage Confidential Documents', iconName: 'FiFileText' },
        ],
      },
      {
        id: 'policy-management',
        label: 'Policy Management',
        iconName: 'FiFileText',
      },
    ],
  },
  {
    id: 'user-management',
    label: 'User Management',
    iconName: 'FiUsers',
    children: [
      { id: 'create-users', label: 'Create Users', iconName: 'FiUserPlus' },
      { id: 'edit-users', label: 'Edit Users', iconName: 'FiUserCheck' },
      { id: 'delete-users', label: 'Delete Users', iconName: 'FiUserMinus' },
      { id: 'assign-roles', label: 'Assign Roles', iconName: 'FiSettings' },
    ],
  },
  {
    id: 'financial-operations',
    label: 'Financial Operations',
    iconName: 'FiPieChart',
    children: [
      { id: 'view-financial-data', label: 'View Financial Data', iconName: 'FiTrendingUp' },
      { id: 'approve-transactions', label: 'Approve Transactions', iconName: 'FiDollarSign' },
      { id: 'export-reports', label: 'Export Reports', iconName: 'FiDownload' },
      { id: 'manage-budgets', label: 'Manage Budgets', iconName: 'FiDollarSign' },
    ],
  },
];

const ALL_PERMISSION_LEAVES = Array.from(collectLeafMeta(PERMISSION_TREE_DATA).keys());

const INITIAL_ROLES_DATA: RoleDefinition[] = [
  {
    id: 'super-admin',
    name: 'Super Admin',
    description: 'Full system access',
    iconName: 'FaCrown',
    usersNumber: 3,
    highlight: 'Full lifecycle access',
    auditLog: 'Last updated 2 days ago by Alice Johnson',
    permissionState: buildStateFromEnabled(ALL_PERMISSION_LEAVES),
  },
  {
    id: 'admin',
    name: 'Admin',
    description: 'System management',
    iconName: 'BiShieldQuarter',
    usersNumber: 3,
    highlight: 'Operational controls and document workflows',
    auditLog: 'Last updated 5 days ago by Leo Gupta',
    permissionState: buildStateFromEnabled([
      'view-documents',
      'manage-documents',
      'view-confidential-documents',
      'manage-confidential-documents',
      'policy-management',
      'create-users',
      'edit-users',
    ]),
  },
  {
    id: 'manager',
    name: 'Manager',
    description: 'Team oversight',
    iconName: 'FaUserShield',
    usersNumber: 3,
    highlight: 'Focused on approvals and reporting',
    auditLog: 'Last updated 1 week ago by Sophia Chen',
    permissionState: buildStateFromEnabled([
      'view-documents',
      'view-confidential-documents',
      'policy-management',
      'view-financial-data',
      'export-reports',
    ]),
  },
  {
    id: 'controller',
    name: 'Controller',
    description: 'Financial operations',
    iconName: 'MdAnalytics',
    usersNumber: 5,
    highlight: 'Governance and finance analytics',
    auditLog: 'Last updated 4 hours ago by Ethan Patel',
    permissionState: buildStateFromEnabled([
      'view-documents',
      'manage-documents',
      'view-financial-data',
      'approve-transactions',
      'export-reports',
      'manage-budgets',
    ]),
  },
  {
    id: 'standard-user',
    name: 'Standard User',
    description: 'Regular operations',
    iconName: 'FaUser',
    usersNumber: 5,
    highlight: 'Task execution and collaboration',
    auditLog: 'Last updated 3 weeks ago by Ava Martin',
    permissionState: buildStateFromEnabled([
      'view-documents',
      'view-confidential-documents',
      'view-financial-data',
    ]),
  },
  {
    id: 'auditor',
    name: 'Auditor',
    description: 'Compliance & review',
    iconName: 'RiUserSearchFill',
    usersNumber: 5,
    highlight: 'Evidence review and compliance tracking',
    auditLog: 'Last updated 2 weeks ago by Noah Williams',
    permissionState: buildStateFromEnabled([
      'view-documents',
      'view-confidential-documents',
      'policy-management',
      'view-financial-data',
      'export-reports',
    ]),
  },
  {
    id: 'viewer',
    name: 'Viewer',
    description: 'Read-only access',
    iconName: 'IoEye',
    usersNumber: 5,
    highlight: 'Visibility without edit capabilities',
    auditLog: 'Last updated 1 month ago by Maria Rossi',
    permissionState: buildStateFromEnabled([
      'view-documents',
      'view-confidential-documents',
      'view-financial-data',
    ]),
  },
];

export const useRolePermissionsStore = create<RolePermissionsState>((set) => ({
  permissionTree: PERMISSION_TREE_DATA,
  roles: INITIAL_ROLES_DATA,
  setRoles: (roles) => set({ roles }),
  updateRolePermissionState: (roleId, permissionState) =>
    set((state) => ({
      roles: state.roles.map((role) =>
        role.id === roleId ? { ...role, permissionState: { ...permissionState } } : role,
      ),
    })),
}));
