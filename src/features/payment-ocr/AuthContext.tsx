import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

interface User {
  userid: string;
  email: string;
  full_name: string;
  role: string;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, full_name: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const API_BASE = '/api/payment-ocr';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Load user on mount (cookie is sent automatically)
  useEffect(() => {
    refreshUser();
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/auth/me`, {
        credentials: 'include',
      });
      console.log('[Auth] refreshUser response:', res.status, res.ok);
      if (res.ok) {
        const userData = await res.json();
        console.log('[Auth] User data:', userData);
        setUser(userData);
      } else {
        const text = await res.text();
        console.log('[Auth] Auth failed:', res.status, text);
        // Don't setUser(null) immediately - let the session persist
        // Only clear if it's a real auth error, not a network issue
        if (res.status === 401) {
          setUser(null);
        }
      }
    } catch (err) {
      console.error('Auth refresh failed:', err);
      // Don't clear user on network errors
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      credentials: 'include',
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || 'Login failed');
    await refreshUser();
  };

  const register = async (email: string, password: string, full_name: string) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, full_name }),
      credentials: 'include',
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || 'Registration failed');
    await refreshUser();
    // Grant 5 welcome credits to new user
    try {
      await fetch('/api/grant-welcome-credits', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Authorization': `Bearer ${data.access_token || ''}` },
      });
    } catch (e) {
      console.error('Welcome credits grant failed:', e);
    }
  };

  const logout = async () => {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch (err) {
      console.error('Logout failed:', err);
    }
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

// HOC to protect routes
export const ProtectedRoute: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
    </div>
  );
  if (!user) return null; // Will be handled by redirect in wrapper
  return <>{children}</>;
};