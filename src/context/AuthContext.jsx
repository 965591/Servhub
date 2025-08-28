// src/context/AuthContext.tsx
import React, { createContext, useState} from "react";



export const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (username, email) => {
    setUser({ username, email });
  };

  const logout = () => {
    setUser(null);
  };

  const register = (username, email) => {
    // Normally, call an API here
    setUser({ username, email });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
);
};