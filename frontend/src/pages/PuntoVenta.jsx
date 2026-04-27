import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import productoService from "../services/productoService";
import clienteService from "../services/clienteService";
import ventaService from "../services/ventaService";
import {
  ShoppingCart,
  Search,
  Plus,
  Minus,
  Trash2,
  X,
  User,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";

function PuntoVenta() {
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const [productos, setProductos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [searchProducto, setSearchProducto] = useState("");
  const [searchCliente, setSearchCliente] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState(false);
  const [mostrarBuscarCliente, setMostrarBuscarCliente] = useState(false);

  // Cargar productos y clientes
  const cargarDatos = useCallback(async () => {
    try {
      const [productosData, clientesData] = await Promise.all([
        productoService.getByNegocio(usuario.negocio.id),
        clienteService.getByNegocio(usuario.negocio.id),
      ]);
      setProductos(productosData);
      setClientes(clientesData);
    } catch (err) {
      setError("Error al cargar los datos");
      console.error(err);
    }
  }, [usuario.negocio.id]);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  // Filtrar productos
  const productosFiltrados = productos.filter(
    (producto) =>
      producto.nombre.toLowerCase().includes(searchProducto.toLowerCase()) ||
      producto.sku?.toLowerCase().includes(searchProducto.toLowerCase()),
  );

  // Filtrar clientes
  const clientesFiltrados = clientes.filter(
    (cliente) =>
      cliente.nombre.toLowerCase().includes(searchCliente.toLowerCase()) ||
      cliente.email?.toLowerCase().includes(searchCliente.toLowerCase()),
  );

  // Agregar producto al carrito
  const agregarAlCarrito = (producto) => {
    if (producto.stockActual <= 0) {
      alert("Este producto no tiene stock disponible");
      return;
    }

    const productoEnCarrito = carrito.find((item) => item.id === producto.id);

    if (productoEnCarrito) {
      if (productoEnCarrito.cantidad >= producto.stockActual) {
        alert("No hay suficiente stock disponible");
        return;
      }
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item,
        ),
      );
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  // Aumentar cantidad
  const aumentarCantidad = (productoId) => {
    const producto = productos.find((p) => p.id === productoId);
    const productoEnCarrito = carrito.find((item) => item.id === productoId);

    if (productoEnCarrito.cantidad >= producto.stockActual) {
      alert("No hay suficiente stock disponible");
      return;
    }

    setCarrito(
      carrito.map((item) =>
        item.id === productoId
          ? { ...item, cantidad: item.cantidad + 1 }
          : item,
      ),
    );
  };

  // Disminuir cantidad
  const disminuirCantidad = (productoId) => {
    setCarrito(
      carrito.map((item) =>
        item.id === productoId && item.cantidad > 1
          ? { ...item, cantidad: item.cantidad - 1 }
          : item,
      ),
    );
  };

  // Eliminar del carrito
  const eliminarDelCarrito = (productoId) => {
    setCarrito(carrito.filter((item) => item.id !== productoId));
  };

  // Calcular total
  const calcularTotal = () => {
    return carrito.reduce(
      (total, item) => total + item.precioVenta * item.cantidad,
      0,
    );
  };

  // Seleccionar cliente
  const seleccionarCliente = (cliente) => {
    setClienteSeleccionado(cliente);
    setMostrarBuscarCliente(false);
    setSearchCliente("");
  };

  // Limpiar venta
  const limpiarVenta = () => {
    setCarrito([]);
    setClienteSeleccionado(null);
    setSearchProducto("");
    setError("");
  };

  // Procesar venta
  const procesarVenta = async () => {
    if (carrito.length === 0) {
      setError("Debe agregar al menos un producto");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Preparar datos de la venta según la estructura que espera el backend
      const ventaData = {
        totalVenta: calcularTotal(),
        cliente: clienteSeleccionado ? { id: clienteSeleccionado.id } : null,
        usuario: { id: usuario.id },
        negocio: { id: usuario.negocio.id },
        detalles: carrito.map((item) => ({
          cantidad: item.cantidad,
          precioUnitarioHistorico: item.precioVenta,
          producto: { id: item.id },
        })),
      };

      await ventaService.create(ventaData);

      // Mostrar mensaje de éxito
      setExito(true);

      // Limpiar después de 2 segundos
      setTimeout(() => {
        limpiarVenta();
        setExito(false);
        cargarDatos(); // Recargar productos para actualizar stock
      }, 2000);
    } catch (err) {
      setError(err.message || "Error al procesar la venta");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Modal de éxito
  if (exito) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl p-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            ¡Venta realizada con éxito!
          </h2>
          <p className="text-gray-600">Total: €{calcularTotal().toFixed(2)}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/dashboard")}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <ShoppingCart className="w-7 h-7" />
                  Punto de Venta
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  {usuario?.negocio?.nombre}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Columna Izquierda - Productos */}
          <div className="lg:col-span-2 space-y-6">
            {/* Búsqueda de productos */}
            <div className="bg-white rounded-lg shadow p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar producto por nombre o SKU..."
                  value={searchProducto}
                  onChange={(e) => setSearchProducto(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Lista de productos */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">
                  Productos Disponibles
                </h2>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {productosFiltrados.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    No se encontraron productos
                  </div>
                ) : (
                  <div className="divide-y">
                    {productosFiltrados.map((producto) => (
                      <div
                        key={producto.id}
                        className="p-4 hover:bg-gray-50 flex items-center justify-between"
                      >
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">
                            {producto.nombre}
                          </h3>
                          <p className="text-sm text-gray-500">
                            SKU: {producto.sku || "N/A"} | Stock:{" "}
                            {producto.stockActual}
                          </p>
                          <p className="text-lg font-semibold text-blue-600 mt-1">
                            €{producto.precioVenta.toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => agregarAlCarrito(producto)}
                          disabled={producto.stockActual <= 0}
                          className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Columna Derecha - Carrito */}
          <div className="space-y-6">
            {/* Cliente */}
            <div className="bg-white rounded-lg shadow p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Cliente
              </h2>
              {clienteSeleccionado ? (
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="font-medium text-gray-900">
                        {clienteSeleccionado.nombre}
                      </p>
                      {clienteSeleccionado.email && (
                        <p className="text-sm text-gray-600">
                          {clienteSeleccionado.email}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => setClienteSeleccionado(null)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setMostrarBuscarCliente(!mostrarBuscarCliente)}
                  className="w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition"
                >
                  + Agregar Cliente (Opcional)
                </button>
              )}

              {/* Búsqueda de clientes */}
              {mostrarBuscarCliente && !clienteSeleccionado && (
                <div className="mt-3">
                  <input
                    type="text"
                    placeholder="Buscar cliente..."
                    value={searchCliente}
                    onChange={(e) => setSearchCliente(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                  />
                  <div className="max-h-40 overflow-y-auto border border-gray-200 rounded-lg">
                    {clientesFiltrados.map((cliente) => (
                      <button
                        key={cliente.id}
                        onClick={() => seleccionarCliente(cliente)}
                        className="w-full text-left px-3 py-2 hover:bg-gray-50 border-b last:border-b-0"
                      >
                        <p className="font-medium text-gray-900">
                          {cliente.nombre}
                        </p>
                        {cliente.email && (
                          <p className="text-sm text-gray-600">
                            {cliente.email}
                          </p>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Carrito */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-4 border-b flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  Carrito ({carrito.length})
                </h2>
                {carrito.length > 0 && (
                  <button
                    onClick={limpiarVenta}
                    className="text-sm text-red-600 hover:text-red-700"
                  >
                    Limpiar
                  </button>
                )}
              </div>

              <div className="max-h-64 overflow-y-auto">
                {carrito.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    El carrito está vacío
                  </div>
                ) : (
                  <div className="divide-y">
                    {carrito.map((item) => (
                      <div key={item.id} className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900">
                              {item.nombre}
                            </h3>
                            <p className="text-sm text-gray-500">
                              €{item.precioVenta.toFixed(2)} c/u
                            </p>
                          </div>
                          <button
                            onClick={() => eliminarDelCarrito(item.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => disminuirCantidad(item.id)}
                              className="p-1 rounded bg-gray-200 hover:bg-gray-300"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-medium">
                              {item.cantidad}
                            </span>
                            <button
                              onClick={() => aumentarCantidad(item.id)}
                              className="p-1 rounded bg-gray-200 hover:bg-gray-300"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="font-semibold text-gray-900">
                            €{(item.precioVenta * item.cantidad).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Total y botón de pago */}
              {carrito.length > 0 && (
                <div className="p-4 border-t">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-semibold text-gray-900">
                      Total:
                    </span>
                    <span className="text-2xl font-bold text-blue-600">
                      €{calcularTotal().toFixed(2)}
                    </span>
                  </div>

                  {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-800">{error}</p>
                    </div>
                  )}

                  <button
                    onClick={procesarVenta}
                    disabled={loading}
                    className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
                  >
                    {loading ? "Procesando..." : "Procesar Venta"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default PuntoVenta;
