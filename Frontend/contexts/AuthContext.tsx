
import React, { createContext, useState, useContext, ReactNode, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';
import { useData } from './DataContext';

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => void;
  updateProfile: (profile: Pick<User, 'name' | 'email' | 'organization'>) => Promise<{ ok: boolean; error?: string }>;
  changePassword: (currentPassword: string, nextPassword: string) => Promise<{ ok: boolean; error?: string }>;
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { users, updateOwnProfile, changeOwnPassword } = useData();
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('diwa-user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    const latest = users.find(u => u.id === user.id);
    if (!latest) return;
    if (JSON.stringify(latest) !== JSON.stringify(user)) {
      setUser(latest);
      localStorage.setItem('diwa-user', JSON.stringify(latest));
    }
  }, [users, user]);

  const login = useCallback(async (email: string, pass: string) => {
    setLoading(true);
    setError(null);
    await new Promise(resolve => setTimeout(resolve, 500));

    const foundUser = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (foundUser && foundUser.password === pass && foundUser.status === 'Active') {
      setUser(foundUser);
      localStorage.setItem('diwa-user', JSON.stringify(foundUser));
      if(foundUser.role === 'Admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } else {
      setError('Invalid credentials or inactive account.');
    }
    setLoading(false);
  }, [navigate, users]);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('diwa-user');
    navigate('/');
  }, [navigate]);

  const updateProfile = useCallback(async (profile: Pick<User, 'name' | 'email' | 'organization'>) => {
    if (!user) return { ok: false, error: 'Not authenticated.' };
    const result = updateOwnProfile(user.id, profile);
    if (!result.ok) return result;
    const optimisticUser: User = {
      ...user,
      name: profile.name.trim(),
      email: profile.email.trim().toLowerCase(),
      organization: profile.organization.trim(),
    };
    setUser(optimisticUser);
    localStorage.setItem('diwa-user', JSON.stringify(optimisticUser));
    return { ok: true };
  }, [user, updateOwnProfile]);

  const changePassword = useCallback(async (currentPassword: string, nextPassword: string) => {
    if (!user) return { ok: false, error: 'Not authenticated.' };
    return changeOwnPassword(user.id, currentPassword, nextPassword);
  }, [user, changeOwnPassword]);

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, changePassword, loading, error }}>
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
