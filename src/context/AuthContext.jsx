// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Încercăm să citim user-ul salvat în localStorage (persistență între reload-uri)
    const saved = localStorage.getItem("loggedUser");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("loggedUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("loggedUser");
    }
  }, [user]);

  // LOGIN FAKE: acceptă orice id + parolă
  function login(identifier, password) {
    const fakeUser = {
      id: identifier,
      name: identifier,
    };
    setUser(fakeUser);
  }

  function logout() {
    setUser(null);
  }

  const value = {
    user,
    login,
    logout,
    isLoggedIn: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
