import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session on refresh
  useEffect(() => {
    const savedToken = localStorage.getItem("organlink_token");
    const savedUser = localStorage.getItem("organlink_user");

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // 🔑 Login
  const login = async (email, password) => {
    try {
      const response = await axios.post("/api/auth/login", { email, password });

      if (response.data.token && response.data.user) {
        setToken(response.data.token);
        setUser(response.data.user);
        localStorage.setItem("organlink_token", response.data.token);
        localStorage.setItem(
          "organlink_user",
          JSON.stringify(response.data.user)
        );
      }
    } catch (error) {
      console.error("Login error:", error);
      throw new Error(
        error.response?.data?.message || "Login failed, please try again"
      );
    }
  };

  // 📝 Register
  const register = async (userData) => {
    try {
      const response = await axios.post("/api/auth/register", userData);

      if (response.data.token && response.data.user) {
        setToken(response.data.token);
        setUser(response.data.user);
        localStorage.setItem("organlink_token", response.data.token);
        localStorage.setItem(
          "organlink_user",
          JSON.stringify(response.data.user)
        );
      }
    } catch (error) {
      console.error("Registration error:", error);
      throw new Error(
        error.response?.data?.message || "Registration failed, please try again"
      );
    }
  };

  // 🚪 Logout
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("organlink_token");
    localStorage.removeItem("organlink_user");
  };

  const value = {
    user,
    token,
    login,
    register,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
