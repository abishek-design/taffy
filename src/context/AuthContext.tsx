import { createContext, useContext, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { DemoUser } from '../types/store';

interface AuthContextValue {
  user: DemoUser | null;
  signInDemo: (name: string, email: string) => void;
  signOutDemo: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useLocalStorage<DemoUser | null>('taffykids_demo_user', null);

  const signInDemo = (name: string, email: string) => {
    setUser({ name: name.trim(), email: email.trim() });
  };

  const signOutDemo = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signInDemo,
        signOutDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
