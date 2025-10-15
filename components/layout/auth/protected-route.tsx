'use client';

import routePermissions from '@/config/route-permissions.json';
import { useAuthStore } from '@/lib/stores/authStore';
import { normalizePath } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';
import { useAuth } from '@/context';

function findMatchingPath(path: string): string | undefined {
  const paths = Object.keys(routePermissions);
  return paths.find((p) => path.startsWith(p));
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const pathname = normalizePath(usePathname() || '');
  const router = useRouter();
  const { user, isInitialized, isAuthenticated } = useAuth();
  const { logout } = useAuthStore();

  useEffect(() => {
    // Wait for initialization to complete
    if (!isInitialized) return;

    const isLoginPage = pathname === '/login';
    console.log(user);
    // If user is not logged in and not on login page, redirect to login
    if (!isAuthenticated && !isLoginPage) {
      // Save the intended destination URL
      localStorage.setItem('redirectAfterLogin', pathname);
      router.push('/login');
      return;
    }

    // If user is logged in and on login page, redirect to main page
    if (isAuthenticated && isLoginPage) {
      const redirectUrl = localStorage.getItem('redirectAfterLogin') || '/';
      localStorage.removeItem('redirectAfterLogin');
      router.push(redirectUrl);
      return;
    }
  }, [isAuthenticated, isInitialized, pathname, router]);

  // Wait for initialization
  if (!isInitialized) {
    return null;
  }

  // Don't render anything while redirecting
  if (!isAuthenticated && pathname !== '/login') {
    return null;
  }

  if (isAuthenticated && pathname === '/login') {
    return null;
  }

  // Now check permissions for authenticated users
  const permissions = user?.permissions || [];
  const matchedPath = findMatchingPath(pathname);
  const required = matchedPath ? (routePermissions as Record<string, string[]>)[matchedPath] : [];

  const hasAccess =
    required.length === 0 || required.some((perm: string) => permissions.includes(perm));

  if (!hasAccess) {
    // TODO: Design you don't have permetion component.
    return (
      <div className="p-10 text-center text-red-600">🚫 You don't have access to this page.</div>
    );
  }

  return <>{children}</>;
}

export default ProtectedRoute;