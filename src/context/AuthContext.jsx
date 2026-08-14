import React, { createContext, useContext, useState, useEffect } from "react";
import { getAuthUser, setAuthUser, clearAuthUser, authenticateUser } from "../services/storageService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = getAuthUser();
    if (savedUser) {
      setUser(savedUser);
    }
    setLoading(false);
  }, []);

  const login = (username, password, role) => {
    const result = authenticateUser(username, password, role);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  };

  const logout = () => {
    clearAuthUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
