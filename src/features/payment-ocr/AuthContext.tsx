import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

interface User {
  userid: string;
  email: string;
  full_name: string;
  role: string;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  credits_balance: number;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, full_name: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  ensureAuthLoaded: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const API_BASE = '/api/payment-ocr';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const refreshUser = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/me`, {
        credentials: 'include',
      });
      if (res.ok) {
        const userData = await res.json();
        // Fetch credits balance
        const creditsRes = await fetch(`${API_BASE}/credits/me`, {
          credentials: 'include',
        });
        let credits_balance = 0;
        if (creditsRes.ok) {
          const creditsData = await creditsRes.json();
          credits_balance = creditsData.current_balance ?? 0;
        }
        setUser({ ...userData, credits_balance });
      } else {
        if (res.status === 401) {
          setUser(null);
        }
      }
    } catch (err) {
      console.error('Auth refresh failed:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const ensureAuthLoaded = useCallback(async () => {
    if (!user && !loading) {
      await refreshUser();
    }
  }, [user, loading, refreshUser]);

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
    await refreshUser(); // This now fetches credits balance including welcome bonus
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
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser, ensureAuthLoaded }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const ProtectedRoute: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user, loading, ensureAuthLoaded } = useAuth();

  useEffect(() => {
    ensureAuthLoaded();
  }, [ensureAuthLoaded]);

  if (loading) return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
    </div>
  );
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};