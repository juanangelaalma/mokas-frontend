import { useState, useEffect, useContext, createContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

interface AuthContextInterface {
  token: string | null;
  setToken: (token: string | null) => void;
  clearToken: () => void;
}

const AuthContext = createContext<AuthContextInterface | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useLocalStorage<string | null>('token', null);

    const clearToken = () => setToken(null);

    const value: AuthContextInterface = {
      token,
      setToken,
      clearToken,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
