import React, { useState } from 'react';
import { useUsers, useUserFilters, useUserPermissions } from '@/hooks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface UserManagementDemoProps {
  organizationId: number;
  token: string;
}

export const UserManagementDemo: React.FC<UserManagementDemoProps> = ({
  organizationId,
  token,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Main users hook
  const {
    users,
    isLoading,
    isError,
    errorMessage,
    pagination,
    refetch,
    clearError,
    getUserById,
    getUsersByRole,
    searchUsers,
  } = useUsers(organizationId, token);

  // Filters hook
  const {
    filters,
    setPage,
    setStatus,
    setSearch,
    resetFilters,
  } = useUserFilters();

  // Permissions hook
  const {
    checkUserPermission,
    checkUserRole,
    getUserPermissions,
    getUserRoles,
  } = useUserPermissions();

  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSearch(query);
  };

  // Get filtered users
  const filteredUsers = searchQuery ? searchUsers(searchQuery) : users;

  // Get users by specific roles
  const adminUsers = getUsersByRole('Admin');
  const platformAdminUsers = getUsersByRole('Platform Admin');

  if (isLoading) {
    return <div className="p-4">Loading users...</div>;
  }

  if (isError) {
    return (
      <div className="p-4">
        <div className="text-red-500 mb-2">Error: {errorMessage}</div>
        <Button onClick={clearError}>Clear Error</Button>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">User Management Demo</h1>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex gap-4">
          <Input
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="max-w-md"
          />
          <Button onClick={() => refetch()}>Refresh</Button>
          <Button onClick={resetFilters} variant="outline">
            Reset Filters
          </Button>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={() => setStatus('active')}
            variant={filters.status === 'active' ? 'default' : 'outline'}
            size="sm"
          >
            Active Users
          </Button>
          <Button
            onClick={() => setStatus('inactive')}
            variant={filters.status === 'inactive' ? 'default' : 'outline'}
            size="sm"
          >
            Inactive Users
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-semibold">Total Users</h3>
          <p className="text-2xl">{users.length}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="font-semibold">Admin Users</h3>
          <p className="text-2xl">{adminUsers.length}</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <h3 className="font-semibold">Platform Admins</h3>
          <p className="text-2xl">{platformAdminUsers.length}</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="font-semibold">Active Users</h3>
          <p className="text-2xl">
            {users.filter(u => u.status === 'active').length}
          </p>
        </div>
      </div>

      {/* Users List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">
          Users ({filteredUsers.length})
        </h2>
        
        <div className="grid gap-4">
          {filteredUsers.map((user) => (
            <div key={user.id} className="border rounded-lg p-4 space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{user.name}</h3>
                  <p className="text-gray-600">{user.email}</p>
                  <p className="text-sm text-gray-500">
                    Status: {user.status} | Country: {user.country || 'N/A'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">ID: {user.id}</p>
                  <p className="text-sm text-gray-500">
                    Org: {user.organization_id}
                  </p>
                </div>
              </div>

              {/* User Roles */}
              <div>
                <h4 className="font-medium text-sm mb-1">Roles:</h4>
                <div className="flex flex-wrap gap-1">
                  {user.roles.map((role) => (
                    <span
                      key={role.id}
                      className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs"
                    >
                      {role.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Permission Check Examples */}
              <div className="text-xs text-gray-600">
                <p>
                  Can manage users: {' '}
                  {checkUserPermission(user.id, '[control-panel]:[manage-users]@[tenant]') 
                    ? '✅' : '❌'}
                </p>
                <p>
                  Is Admin: {' '}
                  {checkUserRole(user.id, 'Admin') ? '✅' : '❌'}
                </p>
                <p>
                  Total permissions: {getUserPermissions(user.id).length}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {pagination.total_pages > 1 && (
          <div className="flex justify-center gap-2">
            {Array.from({ length: pagination.total_pages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                onClick={() => setPage(page)}
                variant={filters.page === page ? 'default' : 'outline'}
                size="sm"
              >
                {page}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
