import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { OrganizationUser, UserFilters, OrganizationUserState } from '@/lib/types';
import { UserService } from '@/services/userService';

interface UserActions {
  // Data fetching
  fetchUsers: (organizationId: number, filters?: UserFilters, token?: string) => Promise<void>;
  fetchUserById: (organizationId: number, userId: number, token?: string) => Promise<void>;

  // User management
  createUser: (
    organizationId: number,
    userData: Partial<OrganizationUser>,
    token?: string,
  ) => Promise<void>;
  updateUser: (
    organizationId: number,
    userId: number,
    userData: Partial<OrganizationUser>,
    token?: string,
  ) => Promise<void>;
  deleteUser: (organizationId: number, userId: number, token?: string) => Promise<void>;

  // State management
  setCurrentUser: (user: OrganizationUser | null) => void;
  updateFilters: (filters: Partial<UserFilters>) => void;
  clearError: () => void;
  reset: () => void;

  // Helper methods
  getUserById: (userId: number) => OrganizationUser | undefined;
  getUsersByRole: (roleName: string) => OrganizationUser[];
  getUsersByPermission: (permission: string) => OrganizationUser[];
  searchUsers: (query: string) => OrganizationUser[];
}

type UserStore = OrganizationUserState & UserActions;

const initialState: OrganizationUserState = {
  users: [],
  currentUser: null,
  isLoading: false,
  isError: false,
  errorMessage: null,
  pagination: {
    page: 1,
    total_pages: 1,
  },
  filters: {
    page: 1,
    include_roles: true,
    include_permissions: true,
  },
};

export const useUserStore = create<UserStore>()(
  devtools(
    (set, get) => ({
      ...initialState,

      // Data fetching
      fetchUsers: async (organizationId: number, filters?: UserFilters, token?: string) => {
        set({ isLoading: true, isError: false, errorMessage: null });

        try {
          const mergedFilters = { ...get().filters, ...filters };
          const response = await UserService.fetchUsers(organizationId, mergedFilters, token);

          set({
            users: response.users,
            pagination: response.pagination,
            filters: mergedFilters,
            isLoading: false,
          });
        } catch (error) {
          set({
            isError: true,
            errorMessage: error instanceof Error ? error.message : 'Failed to fetch users',
            isLoading: false,
          });
        }
      },

      fetchUserById: async (organizationId: number, userId: number, token?: string) => {
        set({ isLoading: true, isError: false, errorMessage: null });

        try {
          const user = await UserService.fetchUserById(organizationId, userId, true, true, token);
          set({
            currentUser: user,
            isLoading: false,
          });
        } catch (error) {
          set({
            isError: true,
            errorMessage: error instanceof Error ? error.message : 'Failed to fetch user',
            isLoading: false,
          });
        }
      },

      // User management
      createUser: async (
        organizationId: number,
        userData: Partial<OrganizationUser>,
        token?: string,
      ) => {
        set({ isLoading: true, isError: false, errorMessage: null });

        try {
          const newUser = await UserService.createUser(organizationId, userData, token);
          set((state) => ({
            users: [...state.users, newUser],
            isLoading: false,
          }));
        } catch (error) {
          set({
            isError: true,
            errorMessage: error instanceof Error ? error.message : 'Failed to create user',
            isLoading: false,
          });
        }
      },

      updateUser: async (
        organizationId: number,
        userId: number,
        userData: Partial<OrganizationUser>,
        token?: string,
      ) => {
        set({ isLoading: true, isError: false, errorMessage: null });

        try {
          const updatedUser = await UserService.updateUser(organizationId, userId, userData, token);
          set((state) => ({
            users: state.users.map((user) => (user.id === userId ? updatedUser : user)),
            currentUser: state.currentUser?.id === userId ? updatedUser : state.currentUser,
            isLoading: false,
          }));
        } catch (error) {
          set({
            isError: true,
            errorMessage: error instanceof Error ? error.message : 'Failed to update user',
            isLoading: false,
          });
        }
      },

      deleteUser: async (organizationId: number, userId: number, token?: string) => {
        set({ isLoading: true, isError: false, errorMessage: null });

        try {
          await UserService.deleteUser(organizationId, userId, token);
          set((state) => ({
            users: state.users.filter((user) => user.id !== userId),
            currentUser: state.currentUser?.id === userId ? null : state.currentUser,
            isLoading: false,
          }));
        } catch (error) {
          set({
            isError: true,
            errorMessage: error instanceof Error ? error.message : 'Failed to delete user',
            isLoading: false,
          });
        }
      },

      // State management
      setCurrentUser: (user: OrganizationUser | null) => {
        set({ currentUser: user });
      },

      updateFilters: (filters: Partial<UserFilters>) => {
        set((state) => ({
          filters: { ...state.filters, ...filters },
        }));
      },

      clearError: () => {
        set({ isError: false, errorMessage: null });
      },

      reset: () => {
        set(initialState);
      },

      // Helper methods
      getUserById: (userId: number) => {
        return get().users.find((user) => user.id === userId);
      },

      getUsersByRole: (roleName: string) => {
        return get().users.filter((user) =>
          user.roles.some((role) => role.name.toLowerCase() === roleName.toLowerCase()),
        );
      },

      getUsersByPermission: (permission: string) => {
        return get().users.filter((user) => user.permissions.includes(permission));
      },

      searchUsers: (query: string) => {
        const lowercaseQuery = query.toLowerCase();
        return get().users.filter(
          (user) =>
            user.name.toLowerCase().includes(lowercaseQuery) ||
            user.email.toLowerCase().includes(lowercaseQuery) ||
            user.roles.some((role) => role.name.toLowerCase().includes(lowercaseQuery)),
        );
      },
    }),
    {
      name: 'user-store',
    },
  ),
);

export default useUserStore;
