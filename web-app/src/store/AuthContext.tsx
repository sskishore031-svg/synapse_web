import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { authService, type LoginPayload, type SignupPayload } from '../services/authService';
import type { UserRole } from '../types/api';
import { getStoredUser, setStoredUser, type StoredUser } from '../utils/storage';
import { useSessionExpiry } from '../hooks/useSessionExpiry';
import { useToast } from '../hooks/useToast';

export interface AuthContextValue {
  user: StoredUser | null;
  role: UserRole;
  isAuthenticated: boolean;
  isInitializing: boolean;
  login: (payload: LoginPayload) => Promise<StoredUser | null>;
  signup: (payload: SignupPayload) => Promise<StoredUser | null>;
  logout: () => void;
  updateLocalUser: (patch: Partial<StoredUser>) => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<StoredUser | null>(() => getStoredUser());
  const [isInitializing, setIsInitializing] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    setUser(getStoredUser());
    setIsInitializing(false);
  }, []);

  useSessionExpiry(
    useCallback(() => {
      setUser(null);
      showToast({
        title: 'Session Expired',
        description: 'Please sign in again to continue.',
        variant: 'warning',
      });
    }, [showToast])
  );

  const login = useCallback(async (payload: LoginPayload) => {
    const { user: loggedInUser } = await authService.login(payload);
    setUser(loggedInUser);
    return loggedInUser;
  }, []);

  const signup = useCallback(async (payload: SignupPayload) => {
    const { user: createdUser } = await authService.signup(payload);
    setUser(createdUser);
    return createdUser;
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  const updateLocalUser = useCallback((patch: Partial<StoredUser>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...patch };
      setStoredUser(next);
      return next;
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      role: 'student',
      isAuthenticated: Boolean(user?.id),
      isInitializing,
      login,
      signup,
      logout,
      updateLocalUser,
    }),
    [user, isInitializing, login, signup, logout, updateLocalUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
