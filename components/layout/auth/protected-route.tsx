'use client';

import { usePathname } from 'next/navigation';
import React, { type ReactNode } from 'react';
import routePermissions from '@/config/route-permissions.json';
import { useAuth } from '@/context';
import { normalizePath } from '@/lib/utils';

function findMatchingPath(path: string): string | undefined {
  const paths = Object.keys(routePermissions);
  return paths.find((p) => path.startsWith(p));
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const pathname = normalizePath(usePathname() || '');
  const { user } = useAuth(); // ✅

  const permissions = user?.permissions || [];
  const matchedPath = findMatchingPath(pathname);
  const required = matchedPath ? (routePermissions as Record<string, string[]>)[matchedPath] : [];

  const hasAccess =
    required.length === 0 || required.some((perm: string) => permissions.includes(perm));

  if (!hasAccess) {
    // TODO: Design you don't have permetion component.
    return (
      <div className="p-10 text-center text-red-600">🚫 You don’t have access to this page.</div>
    );
  }

  return <>{children}</>;
}

export default ProtectedRoute;
