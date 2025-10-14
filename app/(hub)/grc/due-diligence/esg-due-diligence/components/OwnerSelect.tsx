'use client';

import { MultiSelect } from '@/components/Multiselect';
import { User } from '@/lib/types/ddiligence.types';
import { useCallback, useEffect, useState } from 'react';

const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

interface OwnerSelectProps {
  currentOwners: string[];
  onChange: (owners: { user_name: string }[]) => void;
}

export function OwnerSelect({ currentOwners, onChange }: OwnerSelectProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${AUTH_URL}/organizations/current/users?limit=1000`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.statusText}`);
      }

      const data = await response.json();
      // Remove duplicates based on user id
      const uniqueUsers = Array.from(
        new Map(data.users.map((user: User) => [user.id, user])).values(),
      );
      setUsers(uniqueUsers || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      setError('Failed to load users. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const userOptions = users.map((user) => ({
    value: user.id.toString(), // Use id as the unique value
    label: user.name, // Display name in the UI
  }));

  const handleChange = (selectedUserIds: string[]) => {
    // Map selected user IDs back to user objects to get names
    const selectedOwners = selectedUserIds
      .map((id) => {
        const user = users.find((u) => u.id.toString() === id);
        return user ? { user_name: user.name } : null;
      })
      .filter((owner): owner is { user_name: string } => owner !== null);

    onChange(selectedOwners);
  };

  return (
    <div className='min-w-[170px]'>
      <MultiSelect
        data={userOptions}
        value={currentOwners
          .map((name) => {
            const user = users.find((u) => u.name === name);
            return user ? user.id.toString() : '';
          })
          .filter(Boolean)}
        onChange={handleChange}
        placeholder={
          isLoading ? 'Loading users...' : error ? 'Error loading users' : 'Select owners'
        }
        disabled={isLoading || !!error}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
