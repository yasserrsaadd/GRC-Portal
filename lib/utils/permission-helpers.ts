import type { PermissionNode } from '@/types/permissions';

export const collectLeafMeta = (
  nodes: PermissionNode[],
  path: string[] = [],
  acc = new Map<string, { id: string; path: string[]; iconName?: string }>(),
) => {
  nodes.forEach((node) => {
    const currentPath = [...path, node.label];
    if (node.children && node.children.length > 0) {
      collectLeafMeta(node.children, currentPath, acc);
    } else {
      acc.set(node.id, { id: node.id, path: currentPath, iconName: node.iconName });
    }
  });

  return acc;
};

export const collectExpandableIds = (nodes: PermissionNode[], acc = new Set<string>()) => {
  nodes.forEach((node) => {
    if (node.children && node.children.length > 0) {
      acc.add(node.id);
      collectExpandableIds(node.children, acc);
    }
  });

  return Array.from(acc);
};

export const clonePermissionState = (state: Record<string, boolean>): Record<string, boolean> => ({ ...state });

export const buildStateFromEnabled = (enabled: string[]): Record<string, boolean> => {
  const state: Record<string, boolean> = {};
  enabled.forEach((id) => {
    state[id] = true;
  });

  return state;
};
