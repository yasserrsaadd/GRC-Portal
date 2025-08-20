"use client";

import { User } from '@types';
import { createContext, useContext, useState, ReactNode } from 'react';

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

    return (
        <AuthContext.Provider value={{ user }}>
            {children}
        </AuthContext.Provider>
    );
}

export { useAuth, AuthProvider };