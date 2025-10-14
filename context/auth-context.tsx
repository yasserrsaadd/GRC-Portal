'use client';

import { useAuthStore } from '@/lib/stores/authStore';
import type { CurrentUser } from '@/lib/types';
import { createContext, type ReactNode, useContext } from 'react';

interface AuthContextType {
  user: CurrentUser | null;
}

const AuthContext = createContext<AuthContextType>({ user: null });

function useAuth() {
  return useContext(AuthContext);
}

interface AuthProviderProps {
  children: ReactNode;
}

function AuthProvider({ children }: AuthProviderProps) {
  const { user } = useAuthStore();

  return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>;
}

export { AuthProvider, useAuth };

