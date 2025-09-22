'use client';

import { useState } from 'react';
import { UserSelect } from '@/components/forms/UserSelect';
import { CompanyUser } from '@/lib/types/user';

export function UserSelectExample() {
  const [selectedUser, setSelectedUser] = useState<CompanyUser | null>(null);

  return (
    <div className="p-6 space-y-6 max-w-md">
      <h2 className="text-xl font-semibold">User Select Examples</h2>

      {/* Basic user select */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Select Any User:
        </label>
        <UserSelect
          value={selectedUser?.id}
          onUserSelect={setSelectedUser}
          placeholder="Choose a user..."
        />
        {selectedUser && (
          <div className="mt-2 p-2 bg-gray-50 rounded text-sm">
            <p><strong>Selected:</strong> {selectedUser.name}</p>
            <p><strong>Email:</strong> {selectedUser.email}</p>
            <p><strong>Organization ID:</strong> {selectedUser.organization_id}</p>
          </div>
        )}
      </div>
    </div>
  );
}