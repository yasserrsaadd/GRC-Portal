import { create } from 'zustand';

import Requests from '@/lib/api';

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

type AuditLogPagination = {
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
};

type AuditLogState = {
  entries: AuditLogEntry[];
  isLoading: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  hasLoaded: boolean;
  error: string | null;
  pagination: AuditLogPagination;
  fetchEntries: (options?: { force?: boolean; page?: number; skipCache?: boolean }) => Promise<void>;
  refreshEntries: () => Promise<void>;
  loadMore: () => Promise<void>;
};

const DEFAULT_PAGE_SIZE = 20;

const toOptionalString = (value: any): string | undefined => {
  if (value == null) return undefined;
  const str = typeof value === 'string' ? value.trim() : String(value);
  return str.length ? str : undefined;
};

const normalizeText = (value: any, fallback: string): string => toOptionalString(value) ?? fallback;

const stripBracketTokens = (value: string): string =>
  value.replace(/\[([^\]]+)\]/g, (_match, inner) => {
    const parts = inner.split(':').map((part: string) => part.trim()).filter(Boolean);
    return parts.length ? parts[parts.length - 1] : '';
  });

const collapseWhitespace = (value: string): string => value.replace(/\s+/g, ' ').trim();

const formatDisplayText = (value: string, fallback: string): string => {
  const stripped = collapseWhitespace(stripBracketTokens(value));
  return stripped.length ? stripped : fallback;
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
    if (Array.isArray(current)) return current as T[];
  }

  return [];
};

const resolveObject = (payload: any, paths: string[][]): Record<string, any> | null => {
  if (!payload || typeof payload !== 'object') return null;

  for (const path of paths) {
    let current: any = payload;
    for (const segment of path) {
      if (current == null) break;
      current = current[segment];
    }
    if (current && typeof current === 'object' && !Array.isArray(current)) {
      return current as Record<string, any>;
    }
  }

  return null;
};

const toNumber = (value: any, fallback: number): number => {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : fallback;
};

const mapSeverity = (value: any): AuditLogSeverity => {
  const normalized = normalizeText(value, 'low').toLowerCase();
  if (['critical', 'high', 'severe', 'danger'].some((token) => normalized.includes(token))) {
    return 'high';
  }
  if (['medium', 'moderate', 'warn'].some((token) => normalized.includes(token))) {
    return 'medium';
  }
  return 'low';
};

const formatTimestamp = (input: any): string => {
  if (!input) return 'Just now';
  const date = new Date(input);
  if (Number.isNaN(date.getTime())) {
    return normalizeText(input, 'Just now');
  }

  const diffMs = Date.now() - date.getTime();
  if (diffMs < 0) return date.toLocaleString();

  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;

  return date.toLocaleString();
};

const selectMetadataIcon = (label: string): AuditLogMetadataItem['icon'] => {
  const normalized = label.toLowerCase();
  if (normalized.includes('ticket') || normalized.includes('case')) return 'ticket';
  if (normalized.includes('ip')) return 'ip';
  if (normalized.includes('system') || normalized.includes('service')) return 'system';
  if (normalized.includes('location') || normalized.includes('city') || normalized.includes('region')) return 'location';
  if (normalized.includes('severity') || normalized.includes('risk')) return 'severity';
  return 'user';
};

const buildMetadataItems = (
  raw: any,
  entryId: string,
  severity: AuditLogSeverity,
  actor: { name: string; role: string },
): AuditLogMetadataItem[] => {
  const collected: AuditLogMetadataItem[] = [];
  const seen = new Set<string>();

  const pushItem = (
    label: string,
    value: any,
    icon: AuditLogMetadataItem['icon'],
    tone?: AuditLogMetadataItem['tone'],
  ) => {
    const textValue = toOptionalString(value);
    if (!textValue) return;
    const normalizedLabel = normalizeText(label, 'Metadata');
    const dedupeKey = `${normalizedLabel}:${textValue}`;
    if (seen.has(dedupeKey)) return;
    seen.add(dedupeKey);
    collected.push({
      id: `${entryId}-${collected.length}`,
      label: normalizedLabel,
      value: textValue,
      icon,
      tone,
    });
  };

  const metaArray = resolveArray<any>(raw, [
    ['metadata'],
    ['meta'],
    ['context', 'metadata'],
    ['context'],
    ['details', 'metadata'],
  ]);

  if (metaArray.length > 0) {
    metaArray.forEach((meta) => {
      if (!meta) return;
      if (typeof meta === 'string') {
        pushItem('Note', meta, 'system');
        return;
      }
      if (typeof meta === 'object') {
        const label = meta.label ?? meta.key ?? meta.name ?? 'Metadata';
        const tone = toOptionalString(meta.tone);
        pushItem(
          label,
          meta.value ?? meta.data ?? meta.content ?? meta.text,
          (meta.icon as AuditLogMetadataItem['icon']) ?? selectMetadataIcon(String(label)),
          tone && ['success', 'warning', 'danger'].includes(tone) ? (tone as AuditLogMetadataItem['tone']) : undefined,
        );
      }
    });
  } else {
    const metaObject = resolveObject(raw, [
      ['metadata'],
      ['meta'],
      ['context'],
      ['details'],
    ]);
    if (metaObject) {
      Object.entries(metaObject).forEach(([label, value]) => {
        pushItem(label.replace(/_/g, ' '), value, selectMetadataIcon(label));
      });
    }
  }

  pushItem('Actor', actor.role ? `${actor.name} • ${actor.role}` : actor.name, 'user');
  const ticketReference = raw?.ticket ?? raw?.ticket_id ?? raw?.reference ?? raw?.ref;
  pushItem('Ticket', ticketReference, 'ticket');
  const ip = raw?.ip ?? raw?.ip_address ?? raw?.metadata?.ip ?? raw?.context?.ip;
  pushItem('IP', ip, 'ip');
  const location = raw?.location ?? raw?.metadata?.location ?? raw?.context?.location ?? raw?.geo;
  pushItem('Location', location, 'location');

  const severityTone: AuditLogMetadataItem['tone'] = severity === 'high' ? 'danger' : severity === 'medium' ? 'warning' : 'success';
  pushItem('Severity', severity.charAt(0).toUpperCase() + severity.slice(1), 'severity', severityTone);

  return collected;
};

const createAuditLogEntry = (raw: any, index: number): AuditLogEntry => {
  const idCandidate =
    raw?.id ??
    raw?.log_id ??
    raw?.uuid ??
    raw?.event_id ??
    raw?.reference ??
    raw?.created_at ??
    raw?.timestamp;

  const id = toOptionalString(idCandidate) ?? `audit-log-${Date.now().toString(36)}-${index}`;
  const rawActionType = normalizeText(
    raw?.action_type ?? raw?.actionType ?? raw?.action ?? raw?.category ?? raw?.module,
    'General',
  );
  const actionType = formatDisplayText(rawActionType, 'General');
  const rawEntity = normalizeText(raw?.entity ?? raw?.target ?? raw?.resource ?? raw?.subject, 'System');
  const entity = formatDisplayText(rawEntity, 'System');
  const rawTitle = normalizeText(
    raw?.title ?? raw?.message ?? raw?.summary ?? `${actionType} • ${entity}`,
    `${actionType} update`,
  );
  const title = formatDisplayText(rawTitle, `${actionType} update`);
  const rawDescription = normalizeText(
    raw?.description ?? raw?.details ?? raw?.note ?? raw?.message,
    'No additional details provided.',
  );
  const description = formatDisplayText(rawDescription, 'No additional details provided.');
  const occurredAtValue =
    raw?.occurred_at ?? raw?.occurredAt ?? raw?.created_at ?? raw?.createdAt ?? raw?.timestamp ?? raw?.time;
  const occurredAt = formatTimestamp(occurredAtValue);
  const severity = mapSeverity(raw?.severity ?? raw?.level ?? raw?.status ?? raw?.impact);
  const rawActorName = normalizeText(
    raw?.actor?.name ?? raw?.user?.name ?? raw?.user_name ?? raw?.performed_by ?? raw?.actor_name,
    'System',
  );
  const actorName = formatDisplayText(rawActorName, 'System');
  const rawActorRole = normalizeText(
    raw?.actor?.role ?? raw?.user?.role ?? raw?.user_role ?? raw?.actor_role ?? raw?.role,
    'System',
  );
  const actorRole = formatDisplayText(rawActorRole, 'System');
  const actor = { name: actorName, role: actorRole };

  const metadata = buildMetadataItems(raw, id, severity, actor);

  return {
    id,
    actionType,
    entity,
    title,
    description,
    occurredAt,
    severity,
    actor,
    metadata,
    highlight: Boolean(raw?.highlight ?? severity === 'high'),
  };
};

export const useAuditLogStore = create<AuditLogState>((set, get) => ({
  entries: [],
  isLoading: false,
  isRefreshing: false,
  isLoadingMore: false,
  hasLoaded: false,
  error: null,
  pagination: {
    page: 1,
    limit: DEFAULT_PAGE_SIZE,
    total: 0,
    hasMore: false,
  },

  fetchEntries: async ({ force = false, page = 1, skipCache = false } = {}) => {
    const { isLoading, hasLoaded, pagination } = get();
    if (isLoading) return;
    if (!force && hasLoaded && page === pagination.page) return;

    set({ isLoading: true, error: null });

    try {
      const limit = pagination.limit || DEFAULT_PAGE_SIZE;
      const response = await Requests.Logs.list({ page, limit }, { skipCache });
      if (!response.success) {
        throw new Error(response.error ?? 'Failed to load audit logs');
      }

      const rawEntries = resolveArray<any>(response.data, [
        ['logs'],
        ['data', 'logs'],
        ['data', 'data'],
        ['data'],
        ['result'],
        ['results'],
        ['items'],
      ]);

      const mappedEntries = rawEntries.map((entry, index) => createAuditLogEntry(entry, index));

          const paginationData =
            resolveObject(response.data, [
              ['pagination'],
              ['data', 'pagination'],
              ['meta'],
              ['data', 'meta'],
              ['result', 'meta'],
            ]) ?? {};

          const root = (response.data && typeof response.data === 'object') ? response.data : {};

          const perPage = toNumber(
            paginationData.per_page ??
              paginationData.perPage ??
              paginationData.limit ??
              paginationData.pageSize ??
              root.per_page ??
              root.perPage ??
              root.limit ??
              limit,
            limit,
          );

          const currentPage = toNumber(
            paginationData.page ??
              paginationData.current_page ??
              paginationData.currentPage ??
              root.page ??
              root.current_page ??
              root.currentPage ??
              page,
            page,
          );

          const totalCandidates =
            paginationData.total ??
            paginationData.total_count ??
            paginationData.count ??
            paginationData.totalCount ??
            root.total ??
            root.total_count ??
            root.count ??
            root.totalCount ??
            mappedEntries.length;

          const total = toNumber(
            totalCandidates,
            mappedEntries.length,
          );

          const totalPages = toNumber(
            paginationData.total_pages ??
              paginationData.totalPages ??
              root.total_pages ??
              root.totalPages ??
              (perPage > 0 ? Math.ceil(total / perPage) : 1),
            perPage > 0 ? Math.max(1, Math.ceil(total / perPage)) : 1,
          );

          const hasMore =
            typeof paginationData.has_more === 'boolean'
              ? paginationData.has_more
              : typeof paginationData.hasMore === 'boolean'
              ? paginationData.hasMore
              : typeof root.has_more === 'boolean'
              ? root.has_more
              : typeof root.hasMore === 'boolean'
              ? root.hasMore
              : totalPages > 0
              ? currentPage < totalPages
              : currentPage * perPage < total;

      set({
        entries: mappedEntries,
        pagination: {
          page: currentPage,
          limit: perPage,
          total,
          hasMore,
        },
        isLoading: false,
        hasLoaded: true,
        error: null,
      });
    } catch (error: any) {
      set({
        isLoading: false,
        error: error?.message ?? 'Failed to load audit logs',
      });
    }
  },

  refreshEntries: async () => {
    const { isRefreshing } = get();
    if (isRefreshing) return;

    set({ isRefreshing: true });
    try {
      await get().fetchEntries({ force: true, page: 1, skipCache: true });
    } finally {
      set({ isRefreshing: false });
    }
  },

  loadMore: async () => {
    const { isLoadingMore, pagination, entries, hasLoaded } = get();
    if (isLoadingMore || !hasLoaded || !pagination.hasMore) return;

    const nextPage = pagination.page + 1;
    set({ isLoadingMore: true });

    try {
      const response = await Requests.Logs.list({ page: nextPage, limit: pagination.limit }, { skipCache: true });
      if (!response.success) {
        throw new Error(response.error ?? 'Failed to load more audit logs');
      }

      const rawEntries = resolveArray<any>(response.data, [
        ['logs'],
        ['data', 'logs'],
        ['data', 'data'],
        ['data'],
        ['result'],
        ['results'],
        ['items'],
      ]);

      const mappedEntries = rawEntries.map((entry, index) => createAuditLogEntry(entry, index));
      const combined = new Map<string, AuditLogEntry>();
      entries.forEach((entry) => combined.set(entry.id, entry));
      mappedEntries.forEach((entry) => combined.set(entry.id, entry));

      const paginationData =
        resolveObject(response.data, [
          ['pagination'],
          ['data', 'pagination'],
          ['meta'],
          ['data', 'meta'],
          ['result', 'meta'],
        ]) ?? {};

      const root = (response.data && typeof response.data === 'object') ? response.data : {};

      const total = toNumber(
        paginationData.total ??
          paginationData.total_count ??
          paginationData.count ??
          paginationData.totalCount ??
          root.total ??
          root.total_count ??
          root.count ??
          root.totalCount ??
          get().pagination.total,
        get().pagination.total,
      );

      const totalPages = toNumber(
        paginationData.total_pages ??
          paginationData.totalPages ??
          root.total_pages ??
          root.totalPages ??
          (pagination.limit > 0 ? Math.ceil(total / pagination.limit) : 1),
        pagination.limit > 0 ? Math.max(1, Math.ceil(total / pagination.limit)) : 1,
      );

      const hasMore =
        typeof paginationData.has_more === 'boolean'
          ? paginationData.has_more
          : typeof paginationData.hasMore === 'boolean'
          ? paginationData.hasMore
          : typeof root.has_more === 'boolean'
          ? root.has_more
          : typeof root.hasMore === 'boolean'
          ? root.hasMore
          : totalPages > 0
          ? nextPage < totalPages
          : mappedEntries.length >= pagination.limit && nextPage * pagination.limit < (
              total || Infinity
            );

      set({
        entries: Array.from(combined.values()),
        pagination: {
          page: nextPage,
          limit: pagination.limit,
          total,
          hasMore,
        },
        isLoadingMore: false,
      });
    } catch (error: any) {
      set({
        isLoadingMore: false,
        error: error?.message ?? 'Failed to load more audit logs',
      });
    }
  },
}));
