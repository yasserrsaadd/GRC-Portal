"use client";
import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
    permissions: string[];
    [key: string]: any;
}

interface AuthContextType {
    user: User | null;
}

const AuthContext = createContext<AuthContextType>({ user: null });

export function useAuth() {
    return useContext(AuthContext);
}

interface AuthProviderProps {
    children: ReactNode;
    mockUser?: User; // ✅ for testing
}

export function AuthProvider({ children, mockUser }: AuthProviderProps) {
    const [user] = useState<User | null>(mockUser ?? null); // ✅ set user for test

    return (
        <AuthContext.Provider value={{ user }}>
            {children}
        </AuthContext.Provider>
    );
}
