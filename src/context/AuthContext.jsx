import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('mould_up_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    if (user) {
      // Never store passwords
      const safeUser = {
        name: user.name,
        email: user.email,
        isMember: user.isMember || false,
        membershipTier: user.membershipTier || null,
        joinedDate: user.joinedDate || new Date().toISOString().split('T')[0],
      };
      localStorage.setItem('mould_up_user', JSON.stringify(safeUser));
    } else {
      localStorage.removeItem('mould_up_user');
    }
  }, [user]);

  const login = (email, _password) => {
    // Demonstration frontend simulation
    setAuthError(null);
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
    setAuthError(null);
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
    localStorage.removeItem('mould_up_user');
  };

  const toggleMembershipDemo = () => {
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
        isAuthenticated: !!user,
        isMember: user?.isMember || false,
        login,
        signup,
        logout,
        authError,
        setAuthError,
        toggleMembershipDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
