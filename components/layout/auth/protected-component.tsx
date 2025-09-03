'use client';

import React from 'react';
import { usePermissions } from '@/hooks';

type BaseProps = {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  loadingFallback?: React.ReactNode;
  debug?: boolean;
};

type PropsCan = BaseProps & { checkType: 'can'; permissions: string };
type PropsAny = BaseProps & { checkType: 'canAny'; permissions: string[] };
type PropsAll = BaseProps & { checkType: 'canAll'; permissions: string[] };

type ProtectedComponentProps = PropsCan | PropsAny | PropsAll;

const ProtectedComponent = React.memo<ProtectedComponentProps>(function ProtectedComponent({
  checkType,
  permissions,
  fallback = null,
  children,
  loadingFallback = null,
  debug = false,
}) {
  const { check, user } = usePermissions();
  const isLoading = user === undefined;

  if (isLoading) return <>{loadingFallback}</>;

  const allowed = check(checkType, permissions);

  if (debug) {
    console.debug('[ProtectedComponent]', { checkType, permissions, allowed, userId: user?.id });
  }

  return <>{allowed ? children : fallback}</>;
});

export default ProtectedComponent;
