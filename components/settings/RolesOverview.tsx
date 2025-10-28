import React from 'react';
import {
  FiCheckSquare,
  FiChevronDown,
  FiChevronRight,
  FiEdit2,
  FiMinusSquare,
  FiSquare,
  FiTrash2,
} from 'react-icons/fi';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useAlertActions } from '@/context/alert-context';
import { getIconComponent } from '@/lib/utils/icon-resolver';
import { cn } from '@/lib/utils/index';
import {
  clonePermissionState,
  collectExpandableIds,
  collectLeafMeta,
} from '@/lib/utils/permission-helpers';
import { useRolePermissionsStore } from '@/store/rolePermissionsStore';
import type { PermissionNode } from '@/types/permissions';

const Statistics = () => {
  const data = [
    { label: 'Total Roles', value: '6' },
    { label: 'Active Users', value: '124' },
    { label: 'Permissions', value: '45' },
    { label: 'Coverage', value: '98%' },
  ];

  return (
    <div className="bg-bg-1 p-6 rounded-xl border border-border-muted">
      <div className="flex w-full rounded-lg border border-border-muted divide-x divide-border-muted">
        {data.map(({ label, value }) => (
          <div key={label} className="p-6 flex flex-col items-center justify-center w-full text-center">
            <span className="font-semibold text-text text-sm">{label}</span>
            <span className="text-3xl font-bold text-primary mt-1 transition-all">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

type TriState = 'checked' | 'unchecked' | 'indeterminate';

const getNodeStatusFactory = (state: Record<string, boolean>) => {
  const compute = (node: PermissionNode): TriState => {
    if (!node.children || node.children.length === 0) {
      return state[node.id] ? 'checked' : 'unchecked';
    }
    const childStatuses = node.children.map(compute);
    if (childStatuses.every((status) => status === 'checked')) {
      return 'checked';
    }
    if (childStatuses.every((status) => status === 'unchecked')) {
      return 'unchecked';
    }
    return 'indeterminate';
  };
  return compute;
};

const gatherSubtreeNodes = (node: PermissionNode, acc: PermissionNode[] = []) => {
  acc.push(node);
  node.children?.forEach((child) => gatherSubtreeNodes(child, acc));
  return acc;
};

const ROLE_CARD_BASE = 'w-full rounded-2xl p-5 flex items-center justify-between border-2 transition-all text-left';

export default function RolesOverview() {
  const { addAlert } = useAlertActions();
  const permissionTree = useRolePermissionsStore((state) => state.permissionTree);
  const roles = useRolePermissionsStore((state) => state.roles);
  const updateRolePermissionState = useRolePermissionsStore((state) => state.updateRolePermissionState);

  const leafMeta = React.useMemo(() => collectLeafMeta(permissionTree), [permissionTree]);
  const leafIds = React.useMemo(() => Array.from(leafMeta.keys()), [leafMeta]);
  const defaultExpandedIds = React.useMemo(() => collectExpandableIds(permissionTree), [permissionTree]);

  const [selectedRoleId, setSelectedRoleId] = React.useState<string>(() => roles[0]?.id ?? '');
  const [permissionStates, setPermissionStates] = React.useState<Record<string, boolean>>({});
  const [originalStates, setOriginalStates] = React.useState<Record<string, boolean>>({});
  const [expandedIds, setExpandedIds] = React.useState<Set<string>>(() => new Set(defaultExpandedIds));
  const [isReviewOpen, setIsReviewOpen] = React.useState(false);

  const selectedRole = React.useMemo(
    () => roles.find((role) => role.id === selectedRoleId) ?? roles[0],
    [roles, selectedRoleId]
  );

  React.useEffect(() => {
    if (!roles.some((role) => role.id === selectedRoleId) && roles[0]) {
      setSelectedRoleId(roles[0].id);
    }
  }, [roles, selectedRoleId]);

  React.useEffect(() => {
    setExpandedIds(new Set(defaultExpandedIds));
  }, [defaultExpandedIds]);

  React.useEffect(() => {
    if (!selectedRole) return;
    const cloned = clonePermissionState(selectedRole.permissionState);
    setPermissionStates(cloned);
    setOriginalStates(cloned);
  }, [selectedRole]);

  const getNodeStatus = React.useMemo(
    () => getNodeStatusFactory(permissionStates),
    [permissionStates]
  );

  const toggleExpand = React.useCallback((id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const setSubtreeValue = React.useCallback((node: PermissionNode, value: boolean) => {
    setPermissionStates((prev) => {
      const next = { ...prev };
      gatherSubtreeNodes(node).forEach(({ id }) => {
        next[id] = value;
      });
      return next;
    });
  }, []);

  const handleNodeToggle = React.useCallback(
    (node: PermissionNode) => {
      const status = getNodeStatus(node);
      const shouldEnable = status !== 'checked';
      setSubtreeValue(node, shouldEnable);
    },
    [getNodeStatus, setSubtreeValue]
  );

  const handleLeafToggle = React.useCallback(
    (node: PermissionNode) => {
      setPermissionStates((prev) => ({ ...prev, [node.id]: !prev[node.id] }));
    },
    []
  );

  const renderNode = React.useCallback(
    (node: PermissionNode, depth = 0): React.ReactNode => {
      const hasChildren = Boolean(node.children && node.children.length > 0);
      const status = getNodeStatus(node);
      const isExpanded = hasChildren ? expandedIds.has(node.id) : false;
      const CheckboxIcon =
        status === 'checked'
          ? FiCheckSquare
          : status === 'indeterminate'
          ? FiMinusSquare
          : FiSquare;
      const checkboxColor =
        status === 'indeterminate' ? 'text-warning' : status === 'checked' ? 'text-primary' : 'text-text-muted';
      const NodeIcon = node.iconName ? getIconComponent(node.iconName) : null;

      return (
        <div key={node.id} className="flex flex-col">
          <div
            className={cn(
              'flex items-center justify-between py-2 pr-3 rounded-lg transition-all hover:bg-bg-4',
              depth > 0 && 'mt-1'
            )}
            style={{ paddingLeft: depth * 20 }}
          >
            <div className="flex items-center gap-2">
              {hasChildren ? (
                <button
                  type="button"
                  onClick={() => toggleExpand(node.id)}
                  className="text-text-muted transition-all hover:text-text"
                  aria-label={isExpanded ? 'Collapse section' : 'Expand section'}
                >
                  {isExpanded ? <FiChevronDown /> : <FiChevronRight />}
                </button>
              ) : (
                <span className="w-4" />
              )}

              <button
                type="button"
                onClick={() => (hasChildren ? handleNodeToggle(node) : handleLeafToggle(node))}
                className={cn('transition-all', checkboxColor)}
                aria-pressed={status === 'checked'}
                aria-label={`${status === 'checked' ? 'Disable' : 'Enable'} ${node.label}`}
              >
                <CheckboxIcon className="text-lg" />
              </button>

              {NodeIcon ? <NodeIcon className="text-primary" /> : null}
              <span className="text-sm text-text">{node.label}</span>
            </div>
          </div>

          {hasChildren && isExpanded ? (
            <div className="flex flex-col">
              {node.children?.map((child) => renderNode(child, depth + 1))}
            </div>
          ) : null}
        </div>
      );
    },
    [expandedIds, getNodeStatus, handleLeafToggle, handleNodeToggle, toggleExpand]
  );

  const diff = React.useMemo(() => {
    const newlyEnabled: { id: string; path: string[] }[] = [];
    const newlyDisabled: { id: string; path: string[] }[] = [];

    leafIds.forEach((id) => {
      const before = Boolean(originalStates[id]);
      const after = Boolean(permissionStates[id]);
      if (before === after) return;
      const meta = leafMeta.get(id);
      if (!meta) return;
      if (after) {
        newlyEnabled.push(meta);
      } else {
        newlyDisabled.push(meta);
      }
    });

    return { newlyEnabled, newlyDisabled };
  }, [leafIds, leafMeta, originalStates, permissionStates]);

  const hasChanges = diff.newlyEnabled.length > 0 || diff.newlyDisabled.length > 0;

  const handleReset = React.useCallback(() => {
    setPermissionStates(clonePermissionState(originalStates));
  }, [originalStates]);

  const handleConfirmSave = React.useCallback(() => {
    if (!selectedRole) return;

    const nextState = clonePermissionState(permissionStates);
    updateRolePermissionState(selectedRole.id, nextState);
    setOriginalStates(nextState);
    setIsReviewOpen(false);
    addAlert({
      type: 'success',
      title: 'Permissions saved',
      description: `${selectedRole.name} permissions were updated successfully.`,
    });
  }, [addAlert, permissionStates, selectedRole, updateRolePermissionState]);

  const SelectedRoleIcon = React.useMemo(
    () => (selectedRole ? getIconComponent(selectedRole.iconName) : null),
    [selectedRole]
  );

  return (
    <div className="flex gap-6 flex-col">
      <Statistics />

      <div className="flex gap-4 flex-col lg:flex-row">
        <div className="lg:w-1/3 border border-border-muted rounded-2xl bg-bg-1 p-4 flex flex-col gap-4">
          <h3 className="font-semibold text-text">System Roles</h3>
          <div className="flex flex-col gap-3">
            {roles.map((role) => {
              const isActive = role.id === selectedRole?.id;
              const RoleIcon = getIconComponent(role.iconName);
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRoleId(role.id)}
                  className={cn(
                    ROLE_CARD_BASE,
                    isActive ? 'bg-bg-3 border-primary shadow-sm' : 'bg-bg-1 border-border-muted hover:border-primary'
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-bg-2 flex items-center justify-center text-xl text-primary">
                      {RoleIcon ? <RoleIcon /> : null}
                    </div>
                    <div className="flex flex-col">
                      <span className={cn('text-base font-semibold', isActive ? 'text-primary' : 'text-text')}>
                        {role.name}
                      </span>
                      <span className="text-xs text-text-muted">{role.description}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-bg-2 text-text-muted text-xs font-medium">
                      {role.usersNumber} users
                    </span>
                    <Button type="button" variant="ghost" size="icon-sm" className="text-danger transition-all">
                      <FiTrash2 className="text-lg" />
                      <span className="sr-only">Delete role</span>
                    </Button>
                    <Button type="button" variant="ghost" size="icon-sm" className="text-primary transition-all">
                      <FiEdit2 className="text-lg" />
                      <span className="sr-only">Edit role</span>
                    </Button>
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              className="w-full rounded-2xl border-2 border-dashed border-primary bg-bg-3 text-primary font-semibold py-4 transition-all hover:bg-bg-4"
            >
              + Add Custom Role
            </button>
          </div>
        </div>

        <div className="flex-1 bg-bg-1 rounded-2xl p-6 border border-border-muted flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-bg-2 flex items-center justify-center text-2xl text-primary">
                {SelectedRoleIcon ? <SelectedRoleIcon /> : null}
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-text">{selectedRole?.name}</h2>
                <p className="text-sm text-text-muted">{selectedRole?.highlight}</p>
              </div>
            </div>
            <span className="px-4 py-2 rounded-full bg-bg-2 text-text-muted text-sm font-medium">
              {selectedRole?.usersNumber} assigned users
            </span>
          </div>

          <section className="flex-1 overflow-auto rounded-xl border border-border-muted bg-bg-1 p-4">
            <h3 className="text-sm font-semibold text-text mb-3">Permissions</h3>
            <div className="flex flex-col">
              {permissionTree.map((node) => renderNode(node))}
            </div>
          </section>

          <div className="border border-border-muted rounded-xl bg-bg-1 p-4">
            <h4 className="text-sm font-semibold text-text">Audit trail</h4>
            <p className="text-sm text-text-muted mt-2">{selectedRole?.auditLog}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-auto">
            <Button type="button" onClick={() => setIsReviewOpen(true)} disabled={!hasChanges}>
              Save changes
            </Button>
            <Button type="button" variant="outline" onClick={handleReset} disabled={!hasChanges}>
              Reset changes
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={isReviewOpen} onOpenChange={setIsReviewOpen}>
        <DialogContent className="bg-bg-1 border border-border">
          <DialogHeader>
            <DialogTitle className="text-text">Review changes</DialogTitle>
            <DialogDescription className="text-text-muted">
              Confirm updates for the <span className="font-medium text-text">{selectedRole?.name}</span> role before saving.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-text">Permissions enabled</h4>
              {diff.newlyEnabled.length ? (
                <ul className="mt-2 space-y-1 text-sm">
                  {diff.newlyEnabled.map(({ id, path }) => (
                    <li key={`enabled-${id}`} className="flex items-center gap-2 text-success">
                      <span className="font-semibold">+</span>
                      <span>{path.join(' • ')}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-text-muted mt-2">No additional permissions were enabled.</p>
              )}
            </div>

            <div>
              <h4 className="text-sm font-semibold text-text">Permissions disabled</h4>
              {diff.newlyDisabled.length ? (
                <ul className="mt-2 space-y-1 text-sm">
                  {diff.newlyDisabled.map(({ id, path }) => (
                    <li key={`disabled-${id}`} className="flex items-center gap-2 text-danger">
                      <span className="font-semibold">-</span>
                      <span>{path.join(' • ')}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-text-muted mt-2">No permissions were disabled.</p>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setIsReviewOpen(false)}>
              Cancel
            </Button>
            <Button type="button" onClick={handleConfirmSave}>
              Confirm & Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
