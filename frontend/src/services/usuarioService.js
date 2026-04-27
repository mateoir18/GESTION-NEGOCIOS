import api from "./api";

const usuarioService = {
  // Obtener todos los usuarios
  getAll: async () => {
    return await api.get("/usuarios");
  },

  // Obtener usuarios por negocio
  getByNegocio: async (negocioId) => {
    return await api.get(`/usuarios/negocio/${negocioId}`);
  },

  // Obtener usuario por ID
  getById: async (id) => {
    return await api.get(`/usuarios/${id}`);
  },

  // Obtener usuario por email
  getByEmail: async (email) => {
    return await api.get(`/usuarios/email/${email}`);
  },

  // Actualizar usuario
  update: async (id, usuarioData) => {
    return await api.put(`/usuarios/${id}`, usuarioData);
  },

  // Eliminar usuario
  delete: async (id) => {
    return await api.delete(`/usuarios/${id}`);
  },

  // Registrar nuevo empleado (solo ADMIN)
  registrarEmpleado: async (data) => {
    return await api.post("/auth/register", data);
  },
};

export default usuarioService;
