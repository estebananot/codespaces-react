import { useEffect } from 'react';
import { Login } from '@/components/Login';
import { Albums } from '@/components/Albums';
import { useAuth } from '@/hooks/useAuth';

function App() {
  const { accessToken } = useAuth();

  // Keep legacy storage sync for demo fallback: when other tabs logout/login
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'isAuthenticated') {
        // no local state here: AuthProvider manages accessToken; this is kept for compatibility
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const isAuthenticated = !!accessToken;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {!isAuthenticated ? (
        <Login />
      ) : (
        <Albums />
      )}
    </div>
  );
}

export default App;
