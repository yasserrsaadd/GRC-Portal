import { useEffect } from 'react';
import { useUserStore } from '@/store/userStore';
import { UserFilters, UserRole } from '@/lib/types';

/**
 * Custom hook for managing organization users
 */
export const useUsers = (organizationId: number, token?: string) => {
  const {
    users,
    isLoading,
    isError,
    errorMessage,
    pagination,
    filters,
    fetchUsers,
    clearError,
    getUserById,
    getUsersByRole,
    getUsersByPermission,
    searchUsers,
  } = useUserStore();

  // Auto-fetch users when organizationId changes
  useEffect(() => {
    if (organizationId && token) {
      fetchUsers(organizationId, filters, token);
    }
  }, [organizationId, token, fetchUsers, filters]);

  const refetch = (newFilters?: UserFilters) => {
    if (organizationId && token) {
      fetchUsers(organizationId, newFilters || filters, token);
    }
  };

  return {
    users,
    isLoading,
    isError,
    errorMessage,
    pagination,
    filters,
    refetch,
    clearError,
    getUserById,
    getUsersByRole,
    getUsersByPermission,
    searchUsers,
  };
};

/**
 * Custom hook for managing a single user
 */
export const useUser = (organizationId: number, userId: number, token?: string) => {
  const {
    currentUser,
    isLoading,
    isError,
    errorMessage,
    fetchUserById,
    updateUser,
    deleteUser,
    setCurrentUser,
    clearError,
  } = useUserStore();

  // Auto-fetch user when userId changes
  useEffect(() => {
    if (organizationId && userId && token) {
      fetchUserById(organizationId, userId, token);
    }
  }, [organizationId, userId, token, fetchUserById]);

  const handleUpdateUser = async (userData: any) => {
    if (organizationId && userId && token) {
      await updateUser(organizationId, userId, userData, token);
    }
  };

  const handleDeleteUser = async () => {
    if (organizationId && userId && token) {
      await deleteUser(organizationId, userId, token);
    }
  };

  return {
    user: currentUser,
    isLoading,
    isError,
    errorMessage,
    updateUser: handleUpdateUser,
    deleteUser: handleDeleteUser,
    setCurrentUser,
    clearError,
  };
};

/**
 * Custom hook for user permissions management
 */
export const useUserPermissions = () => {
  const { getUsersByPermission, getUsersByRole } = useUserStore();

  const checkUserPermission = (userId: number, permission: string): boolean => {
    const users = useUserStore.getState().users;
    const user = users.find((u: any) => u.id === userId);
    return user?.permissions.includes(permission) || false;
  };

  const checkUserRole = (userId: number, roleName: string): boolean => {
    const users = useUserStore.getState().users;
    const user = users.find((u: any) => u.id === userId);
    return (
      user?.roles.some((role: UserRole) => role.name.toLowerCase() === roleName.toLowerCase()) ||
      false
    );
  };

  const getUserPermissions = (userId: number): string[] => {
    const users = useUserStore.getState().users;
    const user = users.find((u: any) => u.id === userId);
    return user?.permissions || [];
  };

  const getUserRoles = (userId: number) => {
    const users = useUserStore.getState().users;
    const user = users.find((u: any) => u.id === userId);
    return user?.roles || [];
  };

  return {
    getUsersByPermission,
    getUsersByRole,
    checkUserPermission,
    checkUserRole,
    getUserPermissions,
    getUserRoles,
  };
};

/**
 * Custom hook for user search and filtering
 */
export const useUserFilters = () => {
  const { updateFilters, searchUsers, filters } = useUserStore();

  const setPage = (page: number) => {
    updateFilters({ page });
  };

  const setStatus = (status: 'active' | 'inactive') => {
    updateFilters({ status });
  };

  const setSearch = (search: string) => {
    updateFilters({ search });
  };

  const toggleRoles = () => {
    updateFilters({ include_roles: !filters.include_roles });
  };

  const togglePermissions = () => {
    updateFilters({ include_permissions: !filters.include_permissions });
  };

  const resetFilters = () => {
    updateFilters({
      page: 1,
      include_roles: true,
      include_permissions: true,
      status: undefined,
      search: undefined,
    });
  };

  return {
    filters,
    setPage,
    setStatus,
    setSearch,
    toggleRoles,
    togglePermissions,
    resetFilters,
    searchUsers,
  };
};
