import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");
    return token ? { token, username } : null;
  });

  const navigate = useNavigate();

  const login = async (username, password) => {
    try {
      const response = await API.post("/auth/login", { username, password });
      const token = response.data.access_token;
      if (!token) throw new Error("Brak tokena w odpowiedzi backendu");

      localStorage.setItem("token", token);
      localStorage.setItem("username", username);

      setUser({ token, username });

      navigate("/dashboard");
    } catch (error) {
      console.error("Błąd logowania:", error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
