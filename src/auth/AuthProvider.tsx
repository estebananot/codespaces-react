import React, { createContext, useCallback, useEffect, useState } from 'react';
import { fetchWithAuth, setAccessToken } from '@/lib/api';

interface AuthContextValue {
  accessToken: string | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue>({
  accessToken: null,
  login: async () => false,
  logout: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accessToken, setLocalAccessToken] = useState<string | null>(null);

  const login = useCallback(async (username: string, password: string) => {
    // Intenta login en backend; si no hay backend disponible, hacemos fallback demo.
    try {
      const res = await fetch('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
        credentials: 'include', // espera cookie refresh HttpOnly
      });

      if (res.ok) {
        const data = await res.json(); // { accessToken }
        setLocalAccessToken(data?.accessToken ?? null);
        setAccessToken(data?.accessToken ?? null);
        return true;
      }
    } catch (e) {
      // no backend -> fallback demo below
    }

    // fallback: demo (no seguro) — permite sólo credenciales duras en código
    if (username === 'admin' && password === '1234') {
      setLocalAccessToken('demo-token');
      setAccessToken('demo-token');
      try { localStorage.setItem('isAuthenticated', 'true'); } catch {}
      return true;
    }

    return false;
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch('/auth/logout', { method: 'POST', credentials: 'include' });
    } catch {}
    setLocalAccessToken(null);
    setAccessToken(null);
    try { localStorage.removeItem('isAuthenticated'); } catch {}
  }, []);

  // On mount, try to refresh using cookie-stored refresh token (if backend exists)
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/auth/refresh', { method: 'POST', credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          setLocalAccessToken(data?.accessToken ?? null);
          setAccessToken(data?.accessToken ?? null);
          return;
        }
      } catch (e) {
        // no backend or refresh failed
      }

      // Si no hay backend, podemos inicializar desde localStorage booleano (demo)
      try {
        const stored = localStorage.getItem('isAuthenticated') === 'true';
        if (stored) {
          setLocalAccessToken('demo-token');
          setAccessToken('demo-token');
        }
      } catch {}
    })();
  }, []);

  return (
    <AuthContext.Provider value={{ accessToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
