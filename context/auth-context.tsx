'use client';

import { createContext, type ReactNode, useContext, useState } from 'react';
import type { User } from '@/lib/types';

interface AuthContextType {
  user: User | null;
}

const AuthContext = createContext<AuthContextType>({ user: null });

function useAuth() {
  return useContext(AuthContext);
}

interface AuthProviderProps {
  children: ReactNode;
  mockUser?: User; // ✅ for testing
}

function AuthProvider({ children, mockUser }: AuthProviderProps) {
  const [user] = useState<User | null>(mockUser ?? null); // ✅ set user for test

  return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>;
}

export { useAuth, AuthProvider };
