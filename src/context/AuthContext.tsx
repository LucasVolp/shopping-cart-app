'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { User } from '@/types';
import { getSessionUserId, setSessionUserId, clearSession } from '@/lib/auth';
import { getUserById } from '@/services/users';

interface AuthContextValue {
  userId: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (userId: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const hydrate = useCallback(async (id: string) => {
    try {
      const userData = await getUserById(id);
      setUserId(id);
      setUser(userData);
    } catch {
      clearSession();
    }
  }, []);

  useEffect(() => {
    const savedId = getSessionUserId();
    if (savedId) {
      hydrate(savedId).finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, [hydrate]);

  const login = useCallback(
    async (id: string) => {
      setSessionUserId(id);
      await hydrate(id);
    },
    [hydrate],
  );

  const logout = useCallback(() => {
    clearSession();
    setUserId(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        userId,
        user,
        isAuthenticated: !!userId,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
