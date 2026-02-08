// frontend/providers/AuthProvider.tsx
// Authentication context/provider

'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import api from '../lib/api';

interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on initial load
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        // Try to get user profile to verify token validity
        const response = await api.auth.getProfile();
        if (response.success && response.data) {
          setUser(response.data.user);
        }
      } catch (error) {
        // Silently handle auth check failure - user might not be logged in
        // or backend might not be available
        console.debug('Auth status check failed (expected if not logged in):', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await api.auth.login(email, password);
      if (response.success && response.data) {
        setUser(response.data.user);
        // Store token in cookies for proper middleware access
        if (typeof window !== 'undefined') {
          document.cookie = `auth-token=${response.data.token}; path=/; max-age=1800`; // 30 min expiry
        }
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await api.auth.signup(email, password, name);
      if (response.success && response.data) {
        setUser(response.data.user);
        // Store token in cookies for proper middleware access
        if (typeof window !== 'undefined') {
          document.cookie = `auth-token=${response.data.token}; path=/; max-age=1800`; // 30 min expiry
        }
        return true;
      }
      return false;
    } catch (error) {
      console.error('Signup failed:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    api.auth.logout();
    setUser(null);
    // Clear token from cookies
    document.cookie = 'auth-token=; path=/; max-age=0';
  };

  const value: AuthContextType = {
    user,
    isLoggedIn: !!user,
    login,
    signup,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};