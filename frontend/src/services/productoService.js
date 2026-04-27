import api from "./api";

const productoService = {
  // Obtener todos los productos
  getAll: async () => {
    return await api.get("/productos");
  },

  // Obtener productos por negocio
  getByNegocio: async (negocioId) => {
    return await api.get(`/productos/negocio/${negocioId}`);
  },

  // Obtener producto por ID
  getById: async (id) => {
    return await api.get(`/productos/${id}`);
  },

  // Crear nuevo producto
  create: async (productoData) => {
    return await api.post("/productos", productoData);
  },

  // Actualizar producto
  update: async (id, productoData) => {
    return await api.put(`/productos/${id}`, productoData);
  },

  // Eliminar producto
  delete: async (id) => {
    return await api.delete(`/productos/${id}`);
  },

  // Obtener productos con stock bajo
  getStockBajo: async (negocioId) => {
    return await api.get(`/productos/stock-bajo/${negocioId}`);
  },

  // Buscar producto por SKU
  getBySku: async (sku, negocioId) => {
    return await api.get(`/productos/sku/${sku}/negocio/${negocioId}`);
  },
};

export default productoService;
