import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session in localStorage
    const savedUser = localStorage.getItem('concertzz_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock authentication: Accepting any email/password for the demo
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate delay
    const userData = { email, name: email.split('@')[0], id: 'user_' + Date.now() };
    setUser(userData);
    localStorage.setItem('concertzz_user', JSON.stringify(userData));
    return userData;
  };

  const signup = async (email, password, name) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const userData = { email, name, id: 'user_' + Date.now() };
    setUser(userData);
    localStorage.setItem('concertzz_user', JSON.stringify(userData));
    return userData;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('concertzz_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
