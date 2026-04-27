import { useState, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import productoService from "../services/productoService";
import { ArrowLeft, Save, Package } from "lucide-react";

function ProductoForm() {
  const { id } = useParams(); // Si hay ID, estamos editando
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    nombre: "",
    sku: "",
    precioVenta: "",
    stockActual: "",
    stockMinimo: "",
  });

  // Cargar producto si estamos editando
  const cargarProducto = useCallback(async () => {
    try {
      setLoading(true);
      const producto = await productoService.getById(id);
      setFormData({
        nombre: producto.nombre,
        sku: producto.sku || "",
        precioVenta: producto.precioVenta,
        stockActual: producto.stockActual,
        stockMinimo: producto.stockMinimo,
      });
    } catch (err) {
      setError("Error al cargar el producto");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (isEditing) {
      cargarProducto();
    }
  }, [isEditing, cargarProducto]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Preparar datos para enviar al backend
      const productoData = {
        nombre: formData.nombre,
        sku: formData.sku || null,
        precioVenta: parseFloat(formData.precioVenta),
        stockActual: parseInt(formData.stockActual),
        stockMinimo: parseInt(formData.stockMinimo),
        negocio: {
          id: usuario.negocio.id,
        },
      };

      if (isEditing) {
        await productoService.update(id, productoData);
      } else {
        await productoService.create(productoData);
      }

      // Redirigir a la lista de productos
      navigate("/productos");
    } catch (err) {
      setError(err.message || "Error al guardar el producto");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditing) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando producto...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/productos")}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Package className="w-7 h-7" />
                {isEditing ? "Editar Producto" : "Nuevo Producto"}
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                {isEditing
                  ? "Modifica los datos del producto"
                  : "Completa la información del producto"}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Alert */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {/* Form */}
        <div className="bg-white rounded-lg shadow p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nombre */}
            <div>
              <label
                htmlFor="nombre"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Nombre del Producto <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                maxLength={100}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ej: Laptop HP"
              />
            </div>

            {/* SKU */}
            <div>
              <label
                htmlFor="sku"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                SKU (Código)
              </label>
              <input
                type="text"
                id="sku"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                maxLength={50}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ej: LAP-HP-001"
              />
              <p className="mt-1 text-sm text-gray-500">
                Código único del producto (opcional)
              </p>
            </div>

            {/* Precio de Venta */}
            <div>
              <label
                htmlFor="precioVenta"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Precio de Venta (€) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="precioVenta"
                name="precioVenta"
                value={formData.precioVenta}
                onChange={handleChange}
                required
                min="0.01"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0.00"
              />
            </div>

            {/* Stock Actual y Stock Mínimo */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Stock Actual */}
              <div>
                <label
                  htmlFor="stockActual"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Stock Actual <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="stockActual"
                  name="stockActual"
                  value={formData.stockActual}
                  onChange={handleChange}
                  required
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0"
                />
              </div>

              {/* Stock Mínimo */}
              <div>
                <label
                  htmlFor="stockMinimo"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Stock Mínimo <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="stockMinimo"
                  name="stockMinimo"
                  value={formData.stockMinimo}
                  onChange={handleChange}
                  required
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Alerta cuando el stock sea menor o igual a este valor
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate("/productos")}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
              >
                <Save className="w-5 h-5" />
                {loading
                  ? "Guardando..."
                  : isEditing
                    ? "Guardar Cambios"
                    : "Crear Producto"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default ProductoForm;
