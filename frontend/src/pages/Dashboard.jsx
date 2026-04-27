import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  LogOut,
  Store,
  Users,
  Package,
  ShoppingCart,
  Receipt,
  UserCog,
} from "lucide-react";
import productoService from "../services/productoService";
import clienteService from "../services/clienteService";
import ventaService from "../services/ventaService";

function Dashboard() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    productos: 0,
    clientes: 0,
    ventasHoy: 0,
  });

  useEffect(() => {
    const cargarData = async () => {
      try {
        // Cargar productos
        const productos = await productoService.getByNegocio(
          usuario.negocio.id,
        );

        // Cargar clientes
        const clientes = await clienteService.getByNegocio(usuario.negocio.id);

        // Cargar ventas del día
        const ventasHoy = await ventaService.getVentasDelDia(
          usuario.negocio.id,
        );
        const totalVentasHoy = ventasHoy.reduce(
          (total, venta) => total + venta.totalVenta,
          0,
        );

        setStats({
          productos: productos.length,
          clientes: clientes.length,
          ventasHoy: totalVentasHoy,
        });
      } catch (error) {
        console.error("Error al cargar estadísticas:", error);
      }
    };

    if (usuario?.negocio?.id) {
      cargarData();
    }
  }, [usuario?.negocio?.id]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {usuario?.negocio?.nombre || "Dashboard"}
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Bienvenido, {usuario?.nombreCompleto}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              <LogOut className="w-4 h-4" />
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Card 1 - Ventas */}
          <div
            className="bg-white rounded-lg shadow p-6 cursor-pointer hover:shadow-lg transition"
            onClick={() => navigate("/historial-ventas")}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Ventas Hoy</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  €{stats.ventasHoy.toFixed(2)}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          {/* Card 2 - Productos (clickeable) */}
          <div
            onClick={() => navigate("/productos")}
            className="bg-white rounded-lg shadow p-6 cursor-pointer hover:shadow-lg transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Productos</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {stats.productos}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          {/* Card 3 - Clientes (clickeable) */}
          <div
            onClick={() => navigate("/clientes")}
            className="bg-white rounded-lg shadow p-6 cursor-pointer hover:shadow-lg transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Clientes</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {stats.clientes}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          {/* Card 4 - Negocio */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Tu Negocio</p>
                <p className="text-lg font-semibold text-gray-900 mt-1">
                  {usuario?.negocio?.nombre}
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Store className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Accesos Rápidos */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Accesos Rápidos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Gestión de Productos */}
            <button
              onClick={() => navigate("/productos")}
              className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition group"
            >
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition">
                <Package className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">
                  Gestión de Productos
                </p>
                <p className="text-sm text-gray-600">
                  Ver y administrar inventario
                </p>
              </div>
            </button>

            {/* Gestión de Clientes */}
            <button
              onClick={() => navigate("/clientes")}
              className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition group"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">
                  Gestión de Clientes
                </p>
                <p className="text-sm text-gray-600">
                  Ver y administrar clientes
                </p>
              </div>
            </button>

            {/* Punto de Venta - AHORA ACTIVO */}
            <button
              onClick={() => navigate("/punto-venta")}
              className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition group"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition">
                <ShoppingCart className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">Punto de Venta</p>
                <p className="text-sm text-gray-600">Realizar ventas</p>
              </div>
            </button>

            {/* Historial de Ventas - NUEVO */}
            <button
              onClick={() => navigate("/historial-ventas")}
              className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition group"
            >
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition">
                <Receipt className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">
                  Historial de Ventas
                </p>
                <p className="text-sm text-gray-600">Ver todas las ventas</p>
              </div>
            </button>

            {/* Gestión de Empleados - SOLO ADMIN */}
            {usuario?.rol?.nombreRol === "ADMIN" && (
              <button
                onClick={() => navigate("/empleados")}
                className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition group"
              >
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition">
                  <UserCog className="w-6 h-6 text-red-600" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900">
                    Gestión de Empleados
                  </p>
                  <p className="text-sm text-gray-600">Solo ADMIN</p>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Información del Usuario */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Tu Información
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="text-gray-900 font-medium">{usuario?.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Rol</p>
              <p className="text-gray-900 font-medium">
                {usuario?.rol?.nombreRol}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">CIF/NIF del Negocio</p>
              <p className="text-gray-900 font-medium">
                {usuario?.negocio?.cifNif}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Dirección</p>
              <p className="text-gray-900 font-medium">
                {usuario?.negocio?.direccion || "No especificada"}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
