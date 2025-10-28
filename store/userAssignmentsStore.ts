import { create } from 'zustand';

export type UserStatus = 'active' | 'inactive';

export type UserRecord = {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  lastActive: string;
  roles: string[];
};

type UserAssignmentsState = {
  users: UserRecord[];
  addUser: (user: UserRecord) => void;
  removeUser: (userId: string) => void;
  toggleStatus: (userId: string) => void;
  updateRoles: (userId: string, roles: string[]) => void;
};

const INITIAL_USERS: UserRecord[] = [
  {
    id: 'john-doe',
    name: 'John Doe',
    email: 'john.doe@company.com',
    status: 'active',
    lastActive: '2 hours ago',
    roles: ['super-admin', 'admin'],
  },
  {
    id: 'jane-smith',
    name: 'Jane Smith',
    email: 'jane.smith@company.com',
    status: 'inactive',
    lastActive: '2 hours ago',
    roles: ['admin'],
  },
  {
    id: 'mike-brown',
    name: 'Mike Brown',
    email: 'mike.brown@company.com',
    status: 'active',
    lastActive: '2 hours ago',
    roles: ['controller'],
  },
  {
    id: 'sarah-johnson',
    name: 'Sarah Johnson',
    email: 'sarah.j@company.com',
    status: 'active',
    lastActive: '2 hours ago',
    roles: ['admin', 'manager'],
  },
];

export const useUserAssignmentsStore = create<UserAssignmentsState>((set) => ({
  users: INITIAL_USERS,
  addUser: (user) =>
    set((state) => ({
      users: [user, ...state.users],
    })),
  removeUser: (userId) =>
    set((state) => ({
      users: state.users.filter((user) => user.id !== userId),
    })),
  toggleStatus: (userId) =>
    set((state) => ({
      users: state.users.map((user) =>
        user.id === userId
          ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
          : user,
      ),
    })),
  updateRoles: (userId, roles) =>
    set((state) => ({
      users: state.users.map((user) =>
        user.id === userId
          ? {
              ...user,
              roles,
            }
          : user,
      ),
    })),
}));
