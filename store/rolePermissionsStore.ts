import { create } from 'zustand';

import Requests from '@/lib/api';
import { clonePermissionState } from '@/lib/utils/permission-helpers';
import type { PermissionNode, RoleDefinition } from '@/types/permissions';

const DEFAULT_SCOPE = 'tenant';
const FALLBACK_HIGHLIGHT = 'Manage access control for this role.';
const FALLBACK_AUDIT_LOG = 'Permissions last synced with the server.';

const ROLE_ICON_MAP: Record<string, string> = {
  'super admin': 'FaCrown',
  admin: 'BiShieldQuarter',
  manager: 'FaUserShield',
  controller: 'MdAnalytics',
  'standard user': 'FaUser',
  auditor: 'RiUserSearchFill',
  viewer: 'IoEye',
};

const deriveRoleIcon = (name?: string) => {
  if (!name) return undefined;
  const key = name.trim().toLowerCase();
  return ROLE_ICON_MAP[key];
};

const resolveArray = <T>(payload: any, paths: string[][]): T[] => {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload as T[];

  for (const path of paths) {
    let current: any = payload;
    for (const segment of path) {
      if (current == null) break;
      current = current[segment];
    }
    if (Array.isArray(current)) {
      return current as T[];
    }
  }

  return [];
};

type PermissionMetaRecord = {
  permissionId: string;
  scope: string;
  label: string;
  componentId?: string;
  componentName?: string;
};

type PermissionTreeBuildResult = {
  tree: PermissionNode[];
  meta: Record<string, PermissionMetaRecord>;
  idLookup: Record<string, string>;
};

const buildPermissionTreeFromComponents = (payload: any): PermissionTreeBuildResult => {
  const permissionMeta: Record<string, PermissionMetaRecord> = {};
  const permissionIdLookup: Record<string, string> = {};

  const components = resolveArray<any>(payload, [
    ['components'],
    ['data', 'components'],
    ['data', 'data'],
    ['data'],
    ['result'],
    ['results'],
  ]);

  const convertComponent = (component: any): PermissionNode | null => {
    if (!component) return null;

    const componentIdentifier =
      component.id ?? component.uuid ?? component.slug ?? component.key ?? component.name;
    const componentNodeId = `component-${componentIdentifier ?? Math.random().toString(36).slice(2)}`;
    const componentLabel = component.name ?? component.label ?? component.title ?? 'Component';
    const componentIcon = component.icon ?? component.iconName ?? component.icon_name;

    const childComponents = resolveArray<any>(component, [
      ['children'],
      ['components'],
      ['nodes'],
    ]);

    const children: PermissionNode[] = [];

    childComponents.forEach((child) => {
      const convertedChild = convertComponent(child);
      if (convertedChild) {
        children.push(convertedChild);
      }
    });

    const permissions = resolveArray<any>(component, [
      ['permissions'],
      ['permissions', 'data'],
      ['permissions_data'],
      ['component_permissions'],
    ]);

    permissions.forEach((permission) => {
      const rawId =
        permission?.id ??
        permission?.permission_id ??
        permission?.uuid ??
        permission?.code ??
        permission?.slug;
      if (rawId == null) return;

      const permissionId = String(rawId);
      const nodeKey = `permission-${permissionId}`;
      const permissionLabel =
        permission?.name ??
        permission?.label ??
        permission?.slug ??
        `Permission ${permissionId}`;
      const permissionIcon = permission?.icon ?? permission?.iconName ?? permission?.icon_name;
      const permissionScope =
        permission?.scope ?? permission?.default_scope ?? permission?.type ?? DEFAULT_SCOPE;

      children.push({
        id: nodeKey,
        label: permissionLabel,
        iconName: permissionIcon,
      });

      permissionMeta[nodeKey] = {
        permissionId,
        scope: permissionScope,
        label: permissionLabel,
        componentId: componentIdentifier != null ? String(componentIdentifier) : undefined,
        componentName: componentLabel,
      };
      permissionIdLookup[permissionId] = nodeKey;
    });

    if (children.length === 0 && childComponents.length === 0) {
      return null;
    }

    return {
      id: componentNodeId,
      label: componentLabel,
      iconName: componentIcon,
      children: children.length > 0 ? children : undefined,
    };
  };

  const tree = components
    .map((component) => convertComponent(component))
    .filter((node): node is PermissionNode => Boolean(node));

  return {
    tree,
    meta: permissionMeta,
    idLookup: permissionIdLookup,
  };
};

const extractPermissionId = (assignment: any): string | null => {
  if (assignment == null) return null;
  if (typeof assignment === 'string' || typeof assignment === 'number') {
    return String(assignment);
  }
  if (typeof assignment === 'object') {
    const candidate =
      assignment.permission_id ??
      assignment.permissionId ??
      assignment.id ??
      assignment.permission?.id ??
      assignment.permission?.permission_id;
    return candidate != null ? String(candidate) : null;
  }
  return null;
};

const buildPermissionStateFromAssignments = (
  assignments: any[],
  idLookup: Record<string, string>,
): Record<string, boolean> => {
  const state: Record<string, boolean> = {};
  assignments.forEach((assignment) => {
    const permissionId = extractPermissionId(assignment);
    if (!permissionId) return;
    const nodeKey = idLookup[permissionId];
    if (!nodeKey) return;
    state[nodeKey] = true;
  });
  return state;
};

const createRoleDefinition = (
  rawRole: any,
  permissionState: Record<string, boolean>,
): RoleDefinition => {
  const sourceId =
    rawRole?.id ??
    rawRole?.uuid ??
    rawRole?.slug ??
    rawRole?.code ??
    rawRole?.external_id ??
    rawRole?.name;
  const fallbackId = `role-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const id = sourceId != null ? String(sourceId) : fallbackId;
  const name = rawRole?.name ?? rawRole?.title ?? rawRole?.slug ?? 'Unnamed Role';
  const description = rawRole?.description ?? rawRole?.summary ?? undefined;
  const highlight = rawRole?.highlight ?? description ?? FALLBACK_HIGHLIGHT;
  const auditLog = rawRole?.audit_log ?? rawRole?.auditLog ?? FALLBACK_AUDIT_LOG;
  const usersNumber =
    rawRole?.users_count ??
    rawRole?.usersNumber ??
    (Array.isArray(rawRole?.users) ? rawRole.users.length : undefined);

  return {
    id,
    name,
    description,
    iconName: deriveRoleIcon(name) ?? rawRole?.icon ?? rawRole?.iconName,
    usersNumber,
    highlight,
    auditLog,
    status: rawRole?.status ?? rawRole?.state,
    permissionState: clonePermissionState(permissionState),
  };
};

type RolePermissionsState = {
  permissionTree: PermissionNode[];
  permissionMeta: Record<string, PermissionMetaRecord>;
  permissionIdLookup: Record<string, string>;
  roles: RoleDefinition[];
  isLoading: boolean;
  isSaving: boolean;
  hasLoaded: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  saveRolePermissions: (
    roleId: string,
    permissionState: Record<string, boolean>,
  ) => Promise<{ success: boolean; error?: string }>;
  refreshRolePermissions: (roleId: string) => Promise<void>;
  updateRolePermissionState: (roleId: string, permissionState: Record<string, boolean>) => Promise<void>;
};

const extractRoleAssignments = async (rawRole: any): Promise<any[]> => {
  const inlineAssignments = resolveArray<any>(rawRole, [
    ['permissions'],
    ['permissions', 'data'],
    ['role_permissions'],
    ['permissions_data'],
  ]);
  if (inlineAssignments.length > 0) return inlineAssignments;

  if (Array.isArray(rawRole?.permission_ids)) return rawRole.permission_ids;

  const identifier =
    rawRole?.id ??
    rawRole?.uuid ??
    rawRole?.slug ??
    rawRole?.code ??
    rawRole?.external_id;
  if (identifier == null) return [];

  const response = await Requests.Roles.getPermissions(identifier);
  if (!response.success) return [];

  return resolveArray<any>(response.data, [
    ['permissions'],
    ['data', 'permissions'],
    ['data'],
    ['result'],
    ['results'],
  ]);
};

export const useRolePermissionsStore = create<RolePermissionsState>((set, get) => ({
  permissionTree: [],
  permissionMeta: {},
  permissionIdLookup: {},
  roles: [],
  isLoading: false,
  isSaving: false,
  hasLoaded: false,
  error: null,

  fetchAll: async () => {
    const { isLoading, hasLoaded } = get();
    if (isLoading || hasLoaded) return;

    set({ isLoading: true, error: null });

    try {
      const treeResponse = await Requests.Components.getTree({ include_permissions: true });
      if (!treeResponse.success) {
        throw new Error(treeResponse.error ?? 'Unable to load permission tree');
      }

      const { tree, meta, idLookup } = buildPermissionTreeFromComponents(treeResponse.data);

      const rolesResponse = await Requests.Roles.list({ limit: 1000, include_permissions: true, include_users: true });
      if (!rolesResponse.success) {
        throw new Error(rolesResponse.error ?? 'Unable to load roles');
      }

      const rawRoles = resolveArray<any>(rolesResponse.data, [
        ['roles'],
        ['data', 'roles'],
        ['data'],
        ['result'],
        ['results'],
        ['items'],
      ]);

      const roleDefinitions: RoleDefinition[] = [];

      for (const rawRole of rawRoles) {
        const assignments = await extractRoleAssignments(rawRole);
        const permissionState = buildPermissionStateFromAssignments(assignments, idLookup);
        roleDefinitions.push(createRoleDefinition(rawRole, permissionState));
      }

      set({
        permissionTree: tree,
        permissionMeta: meta,
        permissionIdLookup: idLookup,
        roles: roleDefinitions,
        isLoading: false,
        hasLoaded: true,
        error: null,
      });
    } catch (error: any) {
      set({
        error: error?.message ?? 'Failed to load role permissions data',
        isLoading: false,
      });
    }
  },

  saveRolePermissions: async (roleId, permissionState) => {
    if (!roleId) return { success: false, error: 'Invalid role identifier' };

    const { permissionMeta } = get();
    const payload = Object.entries(permissionState)
      .filter(([, enabled]) => Boolean(enabled))
      .map(([nodeKey]) => permissionMeta[nodeKey])
      .filter((meta): meta is PermissionMetaRecord => Boolean(meta))
      .map((meta) => {
        const numericId = Number(meta.permissionId);
        const formattedId = Number.isNaN(numericId) ? meta.permissionId : numericId;
        return { id: formattedId, scope: meta.scope || DEFAULT_SCOPE };
      });

    set({ isSaving: true });

    try {
      const response = await Requests.Roles.updatePermissions(roleId, payload);
      if (!response.success) {
        throw new Error(response.error ?? 'Failed to update role permissions');
      }

      set((state) => ({
        roles: state.roles.map((role) =>
          role.id === roleId
            ? { ...role, permissionState: clonePermissionState(permissionState) }
            : role,
        ),
        isSaving: false,
      }));

      return { success: true };
    } catch (error: any) {
      set({ isSaving: false });
      return { success: false, error: error?.message ?? 'Failed to update role permissions' };
    }
  },

  refreshRolePermissions: async (roleId) => {
    if (!roleId) return;

    const { permissionIdLookup } = get();
    if (Object.keys(permissionIdLookup).length === 0) return;

    const response = await Requests.Roles.getPermissions(roleId);
    if (!response.success) return;

    const assignments = resolveArray<any>(response.data, [
      ['permissions'],
      ['data', 'permissions'],
      ['data'],
      ['result'],
      ['results'],
    ]);

    const permissionState = buildPermissionStateFromAssignments(assignments, permissionIdLookup);

    set((state) => ({
      roles: state.roles.map((role) =>
        role.id === roleId
          ? { ...role, permissionState: clonePermissionState(permissionState) }
          : role,
      ),
    }));
  },

  updateRolePermissionState: async (roleId, permissionState) => {
    await get().saveRolePermissions(roleId, permissionState);
  },
}));
