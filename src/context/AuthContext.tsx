import { createContext, useContext, useMemo, useState, ReactNode } from 'react';

export type UserRole = 'Admin' | 'Doctor' | 'Patient' | 'Staff';

type AuthContextValue = {
  isAuthenticated: boolean;
  role: UserRole | null;
  login: (role: UserRole) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (r: UserRole) => {
    setRole(r);
    setIsAuthenticated(true);
  };
  const logout = () => {
    setRole(null);
    setIsAuthenticated(false);
  };

  const value = useMemo(() => ({ isAuthenticated, role, login, logout }), [isAuthenticated, role]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
