import api from "./api";

const authService = {
  // Registrar nuevo negocio
  registerNegocio: async (data) => {
    return await api.post("/auth/register-negocio", data);
  },

  // Login
  login: async (email, password) => {
    return await api.post("/auth/login", { email, password });
  },

  // Registrar nuevo usuario (empleado) - Solo ADMIN
  registerUsuario: async (data) => {
    return await api.post("/auth/register", data);
  },

  // Logout
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
  },

  // Obtener token del localStorage
  getToken: () => {
    return localStorage.getItem("token");
  },

  // Obtener usuario del localStorage
  getUsuario: () => {
    const usuario = localStorage.getItem("usuario");
    return usuario ? JSON.parse(usuario) : null;
  },

  // Guardar datos de autenticación
  saveAuthData: (token, usuario) => {
    localStorage.setItem("token", token);
    localStorage.setItem("usuario", JSON.stringify(usuario));
  },

  // Verificar si está autenticado
  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },
};

export default authService;
