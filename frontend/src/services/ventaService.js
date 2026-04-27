import api from "./api";

const ventaService = {
  // Obtener todas las ventas
  getAll: async () => {
    return await api.get("/ventas");
  },

  // Obtener ventas por negocio
  getByNegocio: async (negocioId) => {
    return await api.get(`/ventas/negocio/${negocioId}`);
  },

  // Obtener venta por ID
  getById: async (id) => {
    return await api.get(`/ventas/${id}`);
  },

  // Obtener ventas del día
  getVentasDelDia: async (negocioId) => {
    return await api.get(`/ventas/hoy/negocio/${negocioId}`);
  },

  // Obtener ventas por cliente
  getByCliente: async (clienteId) => {
    return await api.get(`/ventas/cliente/${clienteId}`);
  },

  // Obtener ventas por usuario
  getByUsuario: async (usuarioId) => {
    return await api.get(`/ventas/usuario/${usuarioId}`);
  },

  // Crear una nueva venta
  create: async (ventaData) => {
    return await api.post("/ventas", ventaData);
  },

  // Actualizar una venta
  update: async (id, ventaData) => {
    return await api.put(`/ventas/${id}`, ventaData);
  },

  // Eliminar una venta
  delete: async (id) => {
    return await api.delete(`/ventas/${id}`);
  },

  // Obtener ventas entre fechas
  getByFechas: async (negocioId, fechaInicio, fechaFin) => {
    return await api.get(
      `/ventas/fechas/negocio/${negocioId}?fechaInicio=${fechaInicio}&fechaFin=${fechaFin}`,
    );
  },
};

export default ventaService;
