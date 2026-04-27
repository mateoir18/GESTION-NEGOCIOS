import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import ventaService from "../services/ventaService";
import { ArrowLeft, Receipt, User, Calendar, DollarSign } from "lucide-react";

function HistorialVentas() {
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const [ventas, setVentas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [ventaSeleccionada, setVentaSeleccionada] = useState(null);

  // Cargar ventas
  const cargarVentas = useCallback(async () => {
    try {
      setLoading(true);
      const data = await ventaService.getByNegocio(usuario.negocio.id);
      // Ordenar por fecha más reciente primero
      const ventasOrdenadas = data.sort(
        (a, b) => new Date(b.fechaHora) - new Date(a.fechaHora),
      );
      setVentas(ventasOrdenadas);
      setError("");
    } catch (err) {
      setError("Error al cargar el historial de ventas");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [usuario.negocio.id]);

  useEffect(() => {
    cargarVentas();
  }, [cargarVentas]);

  // Formatear fecha
  const formatearFecha = (fechaHora) => {
    const fecha = new Date(fechaHora);
    return fecha.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Ver detalles de una venta
  const verDetalles = (venta) => {
    setVentaSeleccionada(venta);
  };

  // Cerrar modal de detalles
  const cerrarDetalles = () => {
    setVentaSeleccionada(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando historial...</p>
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
                  <Receipt className="w-7 h-7" />
                  Historial de Ventas
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  {ventas.length} ventas registradas
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Alert */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {/* Lista de ventas */}
        {ventas.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <Receipt className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No hay ventas registradas
            </h3>
            <p className="text-gray-600 mb-6">
              Las ventas que realices aparecerán aquí
            </p>
            <button
              onClick={() => navigate("/punto-venta")}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Ir al Punto de Venta
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fecha
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Cliente
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Vendedor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Productos
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {ventas.map((venta) => (
                    <tr key={venta.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">
                            {formatearFecha(venta.fechaHora)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {venta.clienteNombre ? (
                            <>
                              <User className="w-4 h-4 text-purple-600" />
                              <span className="text-sm text-gray-900">
                                {venta.clienteNombre}
                              </span>
                            </>
                          ) : (
                            <span className="text-sm text-gray-400 italic">
                              Sin cliente
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-900">
                          {venta.usuarioNombre}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-600">
                          {venta.detalles?.length || 0} producto(s)
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-semibold text-gray-900">
                            €{venta.totalVenta.toFixed(2)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <button
                          onClick={() => verDetalles(venta)}
                          className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                        >
                          Ver Detalles
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Resumen */}
        {ventas.length > 0 && (
          <div className="mt-6 bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Resumen
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-600 font-medium">
                  Total de Ventas
                </p>
                <p className="text-2xl font-bold text-blue-900 mt-1">
                  {ventas.length}
                </p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm text-green-600 font-medium">
                  Ingresos Totales
                </p>
                <p className="text-2xl font-bold text-green-900 mt-1">
                  €
                  {ventas
                    .reduce((total, venta) => total + venta.totalVenta, 0)
                    .toFixed(2)}
                </p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-purple-600 font-medium">
                  Ticket Promedio
                </p>
                <p className="text-2xl font-bold text-purple-900 mt-1">
                  €
                  {(
                    ventas.reduce(
                      (total, venta) => total + venta.totalVenta,
                      0,
                    ) / ventas.length
                  ).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modal de Detalles */}
      {ventaSeleccionada && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header del Modal */}
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  Detalles de la Venta
                </h2>
                <button
                  onClick={cerrarDetalles}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Contenido del Modal */}
            <div className="p-6 space-y-6">
              {/* Información General */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Fecha y Hora</p>
                  <p className="font-medium text-gray-900">
                    {formatearFecha(ventaSeleccionada.fechaHora)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Cliente</p>
                  <p className="font-medium text-gray-900">
                    {ventaSeleccionada.clienteNombre || "Sin cliente"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Vendedor</p>
                  <p className="font-medium text-gray-900">
                    {ventaSeleccionada.usuarioNombre}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total</p>
                  <p className="font-medium text-green-600 text-lg">
                    €{ventaSeleccionada.totalVenta.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Productos */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">
                  Productos Vendidos
                </h3>
                <div className="border rounded-lg overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                          Producto
                        </th>
                        <th className="px-4 py-2 text-center text-xs font-medium text-gray-500">
                          Cantidad
                        </th>
                        <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">
                          Precio Unit.
                        </th>
                        <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">
                          Subtotal
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {ventaSeleccionada.detalles?.map((detalle) => (
                        <tr key={detalle.id}>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {detalle.productoNombre}
                            {detalle.productoSku && (
                              <span className="text-gray-500 text-xs ml-2">
                                ({detalle.productoSku})
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-sm text-center text-gray-900">
                            {detalle.cantidad}
                          </td>
                          <td className="px-4 py-3 text-sm text-right text-gray-900">
                            €{detalle.precioUnitarioHistorico.toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-sm text-right font-medium text-gray-900">
                            €{detalle.subtotal.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Footer del Modal */}
            <div className="p-6 border-t bg-gray-50">
              <button
                onClick={cerrarDetalles}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HistorialVentas;
