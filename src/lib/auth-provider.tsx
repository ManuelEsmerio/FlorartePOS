'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import type { User, Staff } from './types';
import { mockStaff, mockAdmin } from './mock-data';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (pin: string) => Staff | null;
  loginAdmin: (userId: string, pass: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('flora-pos-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('flora-pos-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (pin: string): Staff | null => {
    const staffMember = mockStaff.find(staff => staff.pin === pin && staff.status === 'active');
    if (staffMember) {
      const { pin: staffPin, ...userToStore } = staffMember;
      const loggedInUser: User = { ...userToStore, type: 'staff' };
      localStorage.setItem('flora-pos-user', JSON.stringify(loggedInUser));
      setUser(loggedInUser);
      router.push('/pos');
      return staffMember;
    }
    return null;
  };

  const loginAdmin = (userId: string, pass: string): boolean => {
    if (userId === mockAdmin.userId && pass === mockAdmin.password) {
      const { password, ...adminToStore } = mockAdmin;
      const loggedInUser: User = { ...adminToStore, type: 'admin' };
      localStorage.setItem('flora-pos-user', JSON.stringify(loggedInUser));
      setUser(loggedInUser);
      router.push('/admin');
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('flora-pos-user');
    setUser(null);
    router.push('/auth');
  };

  const value = { user, loading, login, loginAdmin, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
