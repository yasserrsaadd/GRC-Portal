'use client';

import { useAuthInitialization } from '@/hooks/use-auth-initialization';
import type { CurrentUser } from '@/lib/types';
import { createContext, type ReactNode, useContext } from 'react';
import { Spinner } from '@/components/ui/spinner';

interface AuthContextType {
  user: CurrentUser | null;
  isInitialized: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isInitialized: false,
  isAuthenticated: false
});

function useAuth() {
  return useContext(AuthContext);
}

interface AuthProviderProps {
  children: ReactNode;
}

function AuthProvider({ children }: AuthProviderProps) {
  const { user, isInitialized, isAuthenticated } = useAuthInitialization();

  // Show loading state while initializing
  if (!isInitialized) {
    return (
      <div className='flex h-screen w-full items-center justify-center'>
        <Spinner className='size-8' />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, isInitialized, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthProvider, useAuth };

