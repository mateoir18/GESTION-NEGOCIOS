import { createContext, useState, useContext, useEffect } from "react";
import authService from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Verificar si hay sesión al cargar
  useEffect(() => {
    const token = authService.getToken();
    const usuarioGuardado = authService.getUsuario();

    if (token && usuarioGuardado) {
      setUsuario(usuarioGuardado);
      setIsAuthenticated(true);
    }

    setLoading(false);
  }, []);

  const login = (token, usuarioData) => {
    authService.saveAuthData(token, usuarioData);
    setUsuario(usuarioData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    authService.logout();
    setUsuario(null);
    setIsAuthenticated(false);
  };

  const value = {
    usuario,
    isAuthenticated,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Hook personalizado para usar el contexto
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
};
