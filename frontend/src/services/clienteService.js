import api from "./api";

const clienteService = {
  // Obtener todos los clientes
  getAll: async () => {
    return await api.get("/clientes");
  },

  // Obtener clientes por negocio
  getByNegocio: async (negocioId) => {
    return await api.get(`/clientes/negocio/${negocioId}`);
  },

  // Obtener cliente por ID
  getById: async (id) => {
    return await api.get(`/clientes/${id}`);
  },

  // Crear nuevo cliente
  create: async (clienteData) => {
    return await api.post("/clientes", clienteData);
  },

  // Actualizar cliente
  update: async (id, clienteData) => {
    return await api.put(`/clientes/${id}`, clienteData);
  },

  // Eliminar cliente
  delete: async (id) => {
    return await api.delete(`/clientes/${id}`);
  },

  // Buscar clientes por nombre
  buscarPorNombre: async (nombre, negocioId) => {
    return await api.get(`/clientes/buscar/${nombre}/negocio/${negocioId}`);
  },
};

export default clienteService;
