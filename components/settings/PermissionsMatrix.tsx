'use client';

import React from 'react';
import { FiCheck, FiSearch, FiX } from 'react-icons/fi';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { getIconComponent } from '@/lib/utils/icon-resolver';
import { cn } from '@/lib/utils/index';
import { collectLeafMeta } from '@/lib/utils/permission-helpers';
import { useRolePermissionsStore } from '@/store/rolePermissionsStore';
import type { PermissionNode } from '@/types/permissions';

type MatrixLeaf = {
  id: string;
  label: string;
  iconName?: string;
  breadcrumbs: string[];
  fullPath: string[];
};

type MatrixGroup = {
  id: string;
  label: string;
  iconName?: string;
  leaves: MatrixLeaf[];
};

const buildMatrixGroups = (tree: PermissionNode[], searchTerm: string): MatrixGroup[] => {
  const normalizedQuery = searchTerm.trim().toLowerCase();
  const matchesQuery = (labels: string[]) =>
    normalizedQuery.length === 0 || labels.join(' ').toLowerCase().includes(normalizedQuery);

  const groups: MatrixGroup[] = [];

  const traverse = (node: PermissionNode, ancestors: string[], collector: MatrixLeaf[]) => {
    const path = [...ancestors, node.label];
    if (node.children && node.children.length > 0) {
      node.children.forEach((child) => traverse(child, path, collector));
      return;
    }

    if (!matchesQuery(path)) {
      return;
    }

    const breadcrumbs = path.slice(1, -1);
    collector.push({
      id: node.id,
      label: node.label,
      iconName: node.iconName,
      breadcrumbs,
      fullPath: path,
    });
  };

  tree.forEach((category) => {
    const leaves: MatrixLeaf[] = [];
    traverse(category, [], leaves);
    if (leaves.length > 0) {
      groups.push({
        id: category.id,
        label: category.label,
        iconName: category.iconName,
        leaves,
      });
    }
  });

  return groups;
};

const MetricCard = ({
  label,
  value,
  helper,
}: {
  label: string;
  value: React.ReactNode;
  helper?: string;
}) => (
  <div className="rounded-xl border border-border-muted bg-bg-1 p-4 shadow-sm flex flex-col justify-center items-center">
    <span className="text-xs font-semibold uppercase tracking-wide text-text-muted">{label}</span>
    <span className="mt-1 text-2xl font-semibold text-text">{value}</span>
    {helper ? <span className="mt-1 text-xs text-text-muted">{helper}</span> : null}
  </div>
);

export default function PermissionsMatrix() {
  const permissionTree = useRolePermissionsStore((state) => state.permissionTree);
  const roles = useRolePermissionsStore((state) => state.roles);
  const fetchAll = useRolePermissionsStore((state) => state.fetchAll);
  const isLoading = useRolePermissionsStore((state) => state.isLoading);
  const error = useRolePermissionsStore((state) => state.error);
  const hasLoaded = useRolePermissionsStore((state) => state.hasLoaded);

  const [searchTerm, setSearchTerm] = React.useState('');

  React.useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const leafMeta = React.useMemo(() => collectLeafMeta(permissionTree), [permissionTree]);
  const leafIds = React.useMemo(() => Array.from(leafMeta.keys()), [leafMeta]);
  const totalPermissions = leafIds.length;

  const groups = React.useMemo(
    () => buildMatrixGroups(permissionTree, searchTerm),
    [permissionTree, searchTerm]
  );

  const filteredPermissionCount = React.useMemo(
    () => groups.reduce((acc, group) => acc + group.leaves.length, 0),
    [groups]
  );

  const roleStats = React.useMemo(() => {
    if (totalPermissions === 0) {
      return roles.map((role) => ({ roleId: role.id, enabled: 0, coverage: 0 }));
    }

    return roles.map((role) => {
      const enabled = leafIds.reduce(
        (count, permissionId) => count + (role.permissionState[permissionId] ? 1 : 0),
        0
      );
      const coverage = Math.round((enabled / totalPermissions) * 100);
      return { roleId: role.id, enabled, coverage };
    });
  }, [leafIds, roles, totalPermissions]);

  const statsByRole = React.useMemo(() => {
    const map = new Map<string, { enabled: number; coverage: number }>();
    roleStats.forEach((stat) => map.set(stat.roleId, stat));
    return map;
  }, [roleStats]);

  const averageCoverage = React.useMemo(() => {
    if (roleStats.length === 0) return 0;
    const sum = roleStats.reduce((acc, stat) => acc + stat.coverage, 0);
    return Math.round(sum / roleStats.length);
  }, [roleStats]);

  const [mostPrivileged, mostRestrictive] = React.useMemo(() => {
    if (roleStats.length === 0) return [null, null] as const;
    const sorted = [...roleStats].sort((a, b) => b.coverage - a.coverage);
    return [sorted[0], sorted[sorted.length - 1]] as const;
  }, [roleStats]);

  const roleNameById = React.useMemo(() => {
    const map = new Map<string, string>();
    roles.forEach((role) => map.set(role.id, role.name));
    return map;
  }, [roles]);

  const resetSearch = React.useCallback(() => {
    setSearchTerm('');
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total roles" value={roles.length} helper="Active RBAC profiles" />
        <MetricCard
          label="Unique permissions"
          value={totalPermissions}
          helper="Leaf-level access controls"
        />
        <MetricCard
          label="Average coverage"
          value={`${averageCoverage}%`}
          helper="Enabled permissions across roles"
        />
        <MetricCard
          label="Most restrictive"
          value={mostRestrictive ? roleNameById.get(mostRestrictive.roleId) ?? '—' : '—'}
          helper={
            mostRestrictive
              ? `${mostRestrictive.coverage}% coverage`
              : 'No roles available'
          }
        />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="w-full max-w-xl">
          <div className="relative">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <Input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search permissions, modules, or actions"
              className="pl-10"
            />
            {searchTerm ? (
              <button
                type="button"
                onClick={resetSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted transition-colors hover:text-text"
                aria-label="Clear search"
              >
                <FiX />
              </button>
            ) : null}
          </div>
          {searchTerm ? (
            <p className="mt-1 text-xs text-text-muted">
              Showing {filteredPermissionCount} permission
              {filteredPermissionCount === 1 ? '' : 's'} matching "{searchTerm}".
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-border-muted text-xs text-text-muted">
            {roles.length} roles • {totalPermissions} permissions
          </Badge>
          {mostPrivileged ? (
            <Badge variant="outline" className="border-border-muted text-xs text-text-muted">
              Most access: {roleNameById.get(mostPrivileged.roleId)} ({mostPrivileged.coverage}% )
            </Badge>
          ) : null}
        </div>
      </div>

      <div className="rounded-2xl border border-border-muted bg-bg-1 p-4 shadow-xs">
        {error && !isLoading ? (
          <div className="flex flex-col items-center justify-center gap-3 py-14 text-center text-sm text-danger">
            <span className="font-semibold">Unable to load permissions</span>
            <p className="max-w-md text-text-muted">{error}</p>
            <Button type="button" variant="outline" className="border-danger/40 text-danger" onClick={() => fetchAll()}>
              Retry
            </Button>
          </div>
        ) : !hasLoaded && isLoading ? (
          <div className="flex flex-col gap-3">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="h-14 w-full rounded-xl bg-bg-2 animate-pulse" />
            ))}
          </div>
        ) : filteredPermissionCount === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
            <span className="text-lg font-semibold text-text">No permissions found</span>
            <p className="max-w-md text-sm text-text-muted">
              Try a different search term or reset the filter to see the complete matrix.
            </p>
            <Button type="button" variant="outline" onClick={resetSearch}>
              Reset search
            </Button>
          </div>
        ) : (
          <Table className="min-w-[720px]">
            <TableHeader>
              <TableRow className="bg-bg-2/80">
                <TableHead className="sticky left-0 z-20 w-[280px] min-w-[240px] border-r border-border-muted bg-bg-2/80 text-xs font-semibold uppercase tracking-wide text-text-muted">
                  Permission
                </TableHead>
                {roles.map((role) => {
                  const RoleIcon = getIconComponent(role.iconName);
                  const stats = statsByRole.get(role.id);
                  return (
                    <TableHead key={role.id} className="min-w-[140px] text-center">
                      <div className="flex flex-col items-center gap-1">
                        <div className="flex items-center justify-center gap-2 text-text">
                          {RoleIcon ? <RoleIcon className="text-lg text-primary" /> : null}
                          <span className="text-sm font-semibold">{role.name}</span>
                        </div>
                        <span className="text-xs text-text-muted">
                          {stats ? `${stats.coverage}% coverage` : '0% coverage'}
                        </span>
                      </div>
                    </TableHead>
                  );
                })}
              </TableRow>
            </TableHeader>

            <TableBody>
              {groups.map((group) => {
                const GroupIcon = getIconComponent(group.iconName);
                return (
                  <React.Fragment key={group.id}>
                    <TableRow className="bg-bg-3/80">
                      <TableCell
                        colSpan={roles.length + 1}
                        className="border-border-muted bg-transparent text-xs font-semibold uppercase tracking-wide text-text"
                      >
                        <div className="flex items-center gap-2">
                          {GroupIcon ? <GroupIcon className="text-base text-primary" /> : null}
                          <span>{group.label}</span>
                          <span className="text-[10px] font-medium text-text-muted">{group.leaves.length}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                    {group.leaves.map((leaf) => {
                      const LeafIcon = getIconComponent(leaf.iconName);
                      return (
                        <TableRow key={leaf.id} className="hover:bg-bg-4/60">
                          <TableCell className="sticky left-0 z-10 w-[280px] min-w-[240px] border-r border-border-muted bg-bg-1">
                            <div className="flex items-start gap-3">
                              <div className="mt-1 text-primary">
                                {LeafIcon ? (
                                  <LeafIcon className="text-base" />
                                ) : (
                                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary/40" />
                                )}
                              </div>
                              <div className="flex flex-col">
                                <span className="text-sm font-medium text-text">{leaf.label}</span>
                                {leaf.breadcrumbs.length > 0 ? (
                                  <span className="text-xs text-text-muted">
                                    {leaf.breadcrumbs.join(' • ')}
                                  </span>
                                ) : null}
                              </div>
                            </div>
                          </TableCell>
                          {roles.map((role) => {
                            const isEnabled = Boolean(role.permissionState[leaf.id]);
                            return (
                              <TableCell key={`${role.id}-${leaf.id}`} className="text-center">
                                <div
                                  className={cn(
                                    'mx-auto flex h-8 w-8 items-center justify-center rounded-md border text-sm',
                                    isEnabled
                                      ? 'border-primary bg-primary/10 text-primary'
                                      : 'border-border-muted text-text-muted'
                                  )}
                                  aria-label={`${role.name} ${isEnabled ? 'has' : 'does not have'} ${leaf.label}`}
                                  role="img"
                                >
                                  {isEnabled ? <FiCheck /> : <FiX />}
                                </div>
                              </TableCell>
                            );
                          })}
                        </TableRow>
                      );
                    })}
                  </React.Fragment>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
