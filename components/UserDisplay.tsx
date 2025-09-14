// components/UserDisplay.tsx
'use client';

import { useAuthStore } from '@/lib/stores/authStore';
import { useEffect } from 'react';

export function UserDisplay() {
  const { user, isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    // Only log user data if user is authenticated and data exists
    if (isAuthenticated && user) {
      console.log('User Name:', user.name);
      console.log('User Permissions:', user.permissions);
      console.log('User Organization:', user.organization);
      console.log('User Roles:', user.roles);
    } else if (isAuthenticated && !user) {
      console.log('User is authenticated but user data not loaded yet');
    } else {
      console.log('User not authenticated');
    }
  }, [user, isAuthenticated]);

  if (isLoading) {
    return <div className="text-sm text-gray-500">Loading user data...</div>;
  }

  if (!isAuthenticated) {
    return <div className="text-sm text-gray-500">User not logged in</div>;
  }

  if (!user) {
    return <div className="text-sm text-gray-500">User data not available</div>;
  }

  return null;
}