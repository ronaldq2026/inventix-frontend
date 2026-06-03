'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface User {
  id: string;
  username: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Cargar sesión guardada al montar
  React.useEffect(() => {
    const saved = localStorage.getItem('auth_user');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem('auth_user');
      }
    }
  }, []);

  const login = useCallback((username: string, password: string) => {
    const validUsers = [
      { id: '1', username: 'admin', password: 'admin123', name: 'Administrador' },
      { id: '2', username: 'usuario', password: 'usuario123', name: 'Usuario Técnico' },
    ];

    const found = validUsers.find(u => u.username === username && u.password === password);
    if (found) {
      const userData = { id: found.id, username: found.username, name: found.name };
      setUser(userData);
      localStorage.setItem('auth_user', JSON.stringify(userData));
    } else {
      throw new Error('Usuario o contraseña inválidos');
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('auth_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
