'use client';

import React, { useEffect, useState } from 'react';
import { Check, ChevronsUpDown, User } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useUsersStore } from '@/lib/stores/usersStore';
import { useAuthStore } from '@/lib/stores/authStore';
import { CompanyUser } from '@/lib/types/esg.types';


interface UserSelectProps {
  value?: number | null;
  // eslint-disable-next-line no-unused-vars
  onUserSelect: (user: CompanyUser | null) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  organizationFilter?: number; // Filter by organization_id
}

export function UserSelect({
  value,
  onUserSelect,
  placeholder = "Select user...",
  disabled = false,
  className,
  organizationFilter
}: UserSelectProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { accessToken } = useAuthStore();
  const {
    users,
    isLoading,
    error,
    fetchUsers,
    getUserById,
    getUsersByOrganization
  } = useUsersStore();

  // Fetch users on component mount
  useEffect(() => {
    if (accessToken && users.length === 0 && !isLoading) {
      fetchUsers(accessToken);
    }
  }, [accessToken, users.length, isLoading, fetchUsers]);

  // Get filtered users based on organization filter
  const filteredUsers = React.useMemo(() => {
    let usersList = organizationFilter
      ? getUsersByOrganization(organizationFilter)
      : users;

    // Apply search filter
    if (searchQuery) {
      usersList = usersList.filter(user =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return usersList;
  }, [users, organizationFilter, searchQuery, getUsersByOrganization]);

  const selectedUser = value ? getUserById(value) : null;

  if (error) {
    return (
      <div className="text-sm text-red-500 p-2 border border-red-200 rounded">
        Error loading users: {error}
      </div>
    );
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          disabled={disabled || isLoading}
        >
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className={selectedUser ? "text-foreground" : "text-muted-foreground"}>
              {isLoading
                ? "Loading users..."
                : selectedUser
                  ? selectedUser.name
                  : placeholder
              }
            </span>
          </div>
          <ChevronsUpDown className="h-4 w-4 opacity-50" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-80 p-2" align="start">
        {/* Search input */}
        <div className="mb-2">
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Clear selection option */}
        <DropdownMenuItem
          onSelect={() => {
            onUserSelect(null);
            setOpen(false);
            setSearchQuery('');
          }}
          className="cursor-pointer"
        >
          <div className="flex items-center gap-2 w-full">
            <div className="h-4 w-4" />
            <span className="text-muted-foreground">Clear selection</span>
            {!selectedUser && <Check className="ml-auto h-4 w-4" />}
          </div>
        </DropdownMenuItem>

        {/* Users list */}
        <div className="max-h-48 overflow-y-auto">
          {filteredUsers.length === 0 ? (
            <div className="px-3 py-2 text-sm text-muted-foreground">
              {searchQuery ? 'No users found' : 'No users available'}
            </div>
          ) : (
            filteredUsers.map((user) => (
              <DropdownMenuItem
                key={user.id}
                onSelect={() => {
                  onUserSelect(user);
                  setOpen(false);
                  setSearchQuery('');
                }}
                className="cursor-pointer"
              >
                <div className="flex items-center gap-2 w-full">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{user.name}</span>
                    <span className="text-xs text-muted-foreground">{user.email}</span>
                  </div>
                  {selectedUser?.id === user.id && (
                    <Check className="ml-auto h-4 w-4" />
                  )}
                </div>
              </DropdownMenuItem>
            ))
          )}
        </div>

        {/* Users count */}
        <div className="border-t mt-2 pt-2">
          <div className="text-xs text-muted-foreground px-2">
            {filteredUsers.length} user{filteredUsers.length !== 1 ? 's' : ''} available
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}