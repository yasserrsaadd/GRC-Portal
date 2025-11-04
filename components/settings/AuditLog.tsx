"use client";

import React from 'react';
import {
  FiAlertCircle,
  FiAlertTriangle,
  FiCpu,
  FiGlobe,
  FiLock,
  FiMapPin,
  FiRefreshCw,
  FiSettings,
  FiShield,
  FiTag,
  FiUser,
} from 'react-icons/fi';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils/index';
import {
  type AuditLogEntry,
  type AuditLogMetadataItem,
  type AuditLogSeverity,
  useAuditLogStore,
} from '@/store/auditLogStore';

const actionIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'Role Management': FiShield,
  Authentication: FiLock,
  'Policy Automation': FiSettings,
};

const metadataIconMap: Record<AuditLogMetadataItem['icon'], React.ComponentType<{ className?: string }>> = {
  user: FiUser,
  ticket: FiTag,
  ip: FiGlobe,
  system: FiCpu,
  location: FiMapPin,
  severity: FiAlertTriangle,
};

const severityToneStyles: Record<AuditLogSeverity, { dot: string; text: string; badge: string }> = {
  high: {
    dot: 'bg-danger',
    text: 'text-danger',
    badge: 'border-danger/40 bg-danger/10 text-danger',
  },
  medium: {
    dot: 'bg-warning',
    text: 'text-warning',
    badge: 'border-warning/40 bg-warning/10 text-warning',
  },
  low: {
    dot: 'bg-success',
    text: 'text-success',
    badge: 'border-success/40 bg-success/10 text-success',
  },
};

const metadataToneBadge: Record<NonNullable<AuditLogMetadataItem['tone']>, string> = {
  success: 'border-success/40 bg-success/10 text-success',
  warning: 'border-warning/40 bg-warning/10 text-warning',
  danger: 'border-danger/40 bg-danger/10 text-danger',
};

export default function AuditLog() {
  const entries = useAuditLogStore((state) => state.entries);
  const fetchEntries = useAuditLogStore((state) => state.fetchEntries);
  const refreshEntries = useAuditLogStore((state) => state.refreshEntries);
  const loadMore = useAuditLogStore((state) => state.loadMore);
  const isLoading = useAuditLogStore((state) => state.isLoading);
  const isRefreshing = useAuditLogStore((state) => state.isRefreshing);
  const isLoadingMore = useAuditLogStore((state) => state.isLoadingMore);
  const hasLoaded = useAuditLogStore((state) => state.hasLoaded);
  const error = useAuditLogStore((state) => state.error);
  const hasMore = useAuditLogStore((state) => state.pagination.hasMore);
  const [actionFilter, setActionFilter] = React.useState<string>('all');
  const [entityFilter, setEntityFilter] = React.useState<string>('all');

  React.useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const handleRetry = React.useCallback(() => {
    fetchEntries({ force: true, skipCache: true });
  }, [fetchEntries]);

  const actionOptions = React.useMemo(() => {
    const unique = new Set(entries.map((entry) => entry.actionType));
    return ['all', ...unique];
  }, [entries]);

  const entityOptions = React.useMemo(() => {
    const unique = new Set(entries.map((entry) => entry.entity));
    return ['all', ...unique];
  }, [entries]);

  const filteredEntries = React.useMemo(() => {
    return entries.filter((entry) => {
      const matchesAction = actionFilter === 'all' || entry.actionType === actionFilter;
      const matchesEntity = entityFilter === 'all' || entry.entity === entityFilter;
      return matchesAction && matchesEntity;
    });
  }, [actionFilter, entries, entityFilter]);

  const isInitialLoading = isLoading && !hasLoaded;

  return (
    <section className="space-y-6 rounded-3xl border border-border-muted bg-bg-1 p-6 shadow-sm">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold text-text">Audit Log</h2>
          <p className="text-sm text-text-muted">
            Monitor privileged actions and authentication events across the platform.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          className="gap-2 text-sm"
          onClick={refreshEntries}
          disabled={isRefreshing || isLoading}
        >
          <FiRefreshCw className={cn('size-4', (isRefreshing || isLoading) && 'animate-spin')} />
          {isRefreshing || isLoading ? 'Refreshing…' : 'Refresh'}
        </Button>
      </header>

      {error ? (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          <div className="flex items-center gap-2">
            <FiAlertCircle className="text-base" />
            <span>{error}</span>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="ml-auto border-danger/40 text-danger"
            onClick={handleRetry}
            disabled={isLoading}
          >
            Retry
          </Button>
        </div>
      ) : null}

      <div className="grid gap-4 rounded-2xl border border-border-muted bg-bg-2/40 p-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            Action Type
          </span>
          <Select value={actionFilter} onValueChange={setActionFilter}>
            <SelectTrigger className="w-full justify-between bg-bg-1 text-sm text-text">
              <SelectValue placeholder="All Actions" />
            </SelectTrigger>
            <SelectContent className="bg-bg-1 text-text">
              {actionOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option === 'all' ? 'All Actions' : option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            Entity
          </span>
          <Select value={entityFilter} onValueChange={setEntityFilter}>
            <SelectTrigger className="w-full justify-between bg-bg-1 text-sm text-text">
              <SelectValue placeholder="All Entity" />
            </SelectTrigger>
            <SelectContent className="bg-bg-1 text-text">
              {entityOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option === 'all' ? 'All Entity' : option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

  <div className="space-y-4 max-h-[60vh] overflow-auto pr-1 lg:max-h-[calc(100vh-280px)]">
        {isInitialLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={`audit-log-skeleton-${index}`}
                className="h-32 w-full animate-pulse rounded-2xl border border-border-muted bg-bg-2"
              />
            ))}
          </div>
        ) : filteredEntries.length === 0 ? (
          <div className="rounded-2xl border border-border-muted bg-bg-2/40 p-6 text-center text-sm text-text-muted">
            No audit log entries match the selected filters.
          </div>
        ) : (
          filteredEntries.map((entry) => <AuditLogCard key={entry.id} entry={entry} />)
        )}
      </div>

      {hasLoaded && entries.length > 0 ? (
        <div className="flex justify-center">
          <Button
            type="button"
            variant="outline"
            className="px-6"
            onClick={loadMore}
            disabled={isLoadingMore || !hasMore}
          >
            {isLoadingMore ? 'Loading…' : 'Load More Entries'}
          </Button>
        </div>
      ) : null}
    </section>
  );
}

function AuditLogCard({ entry }: { entry: AuditLogEntry }) {
  const IconComponent = actionIconMap[entry.actionType] ?? FiShield;
  const severity = severityToneStyles[entry.severity];

  return (
    <article
      className={cn(
        'group rounded-2xl border border-border-muted bg-bg-1 p-5 shadow-xs transition-colors duration-200 hover:border-primary/50 hover:bg-primary/5',
        entry.highlight && 'border-primary/50 bg-primary/5 shadow-sm'
      )}
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-4">
          <span
            className={cn(
              'flex size-12 items-center justify-center rounded-2xl bg-bg-3 text-primary/80 transition-colors duration-200 group-hover:bg-primary/15 group-hover:text-primary',
              entry.highlight && 'bg-primary/15 text-primary'
            )}
          >
            <IconComponent className="size-6" />
          </span>
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-text">{entry.title}</h3>
            <p className="text-sm text-text-muted">{entry.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <span className={cn('inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs', severity.badge)}>
            <span className={cn('size-2 rounded-full', severity.dot)} />
            {entry.severity.charAt(0).toUpperCase() + entry.severity.slice(1)} severity
          </span>
          <span>{entry.occurredAt}</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {entry.metadata.map((meta) => {
          const MetaIcon = metadataIconMap[meta.icon];
          const badgeTone = meta.tone
            ? metadataToneBadge[meta.tone]
            : 'border-border-muted bg-bg-2 text-text';
          return (
            <Badge
              key={`${entry.id}-${meta.id}`}
              variant="outline"
              className={cn('flex items-center gap-2 border border-border-muted bg-bg-2/60 text-xs font-medium', badgeTone)}
            >
              <MetaIcon className="size-3.5" />
              <span className="text-text-muted">{meta.label}:</span>
              <span className="text-text">{meta.value}</span>
            </Badge>
          );
        })}
      </div>
    </article>
  );
}
