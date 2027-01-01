import React, { createContext, useContext, useState, useEffect } from 'react';
import { readUser, writeUser, clearUser } from '../utils/authStorage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readUser);

  useEffect(() => {
    writeUser(user);
  }, [user]);

  const login = (email, _password) => {
    // Demonstration frontend simulation
    const mockUser = {
      name: email.split('@')[0].toUpperCase(),
      email: email,
      isMember: true,
      membershipTier: 'six-month',
      joinedDate: '2026-03-15',
    };
    setUser(mockUser);
    return true;
  };

  const signup = (name, email, _password) => {
    // Demonstration frontend simulation
    const newUser = {
      name: name,
      email: email,
      isMember: false,
      membershipTier: null,
      joinedDate: new Date().toISOString().split('T')[0],
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    clearUser();
  };

  const toggleMembershipDemo = () => {
    // Development-only test control. Never available in the production build.
    if (!import.meta.env.DEV) return;

    setUser((prev) => {
      if (!prev) {
        return {
          name: 'DEMO ATHLETE',
          email: 'demo@mouldup.com',
          isMember: true,
          membershipTier: 'six-month',
          joinedDate: '2026-04-01',
        };
      }
      return {
        ...prev,
        isMember: !prev.isMember,
        membershipTier: !prev.isMember ? 'six-month' : null,
      };
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        toggleMembershipDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
