import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import usuarioService from "../services/usuarioService";
import {
  Users,
  Plus,
  Edit,
  Trash2,
  ArrowLeft,
  Mail,
  Shield,
  ShieldAlert,
} from "lucide-react";

function Empleados() {
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Verificar si el usuario es ADMIN
  const esAdmin = usuario?.rol?.nombreRol === "ADMIN";

  // Cargar empleados
  const cargarEmpleados = useCallback(async () => {
    try {
      setLoading(true);
      const data = await usuarioService.getByNegocio(usuario.negocio.id);
      setEmpleados(data);
      setError("");
    } catch (err) {
      setError("Error al cargar los empleados");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [usuario.negocio.id]);

  useEffect(() => {
    // Si no es ADMIN, redirigir al dashboard
    if (!esAdmin) {
      navigate("/dashboard");
      return;
    }
    cargarEmpleados();
  }, [esAdmin, navigate, cargarEmpleados]);

  const handleDelete = async (id) => {
    // No permitir eliminar al propio usuario
    if (id === usuario.id) {
      alert("No puedes eliminarte a ti mismo");
      return;
    }

    if (!window.confirm("¿Estás seguro de eliminar este empleado?")) {
      return;
    }

    try {
      await usuarioService.delete(id);
      setEmpleados(empleados.filter((e) => e.id !== id));
    } catch (err) {
      alert("Error al eliminar el empleado");
      console.error(err);
    }
  };

  // Si no es admin, no mostrar nada (ya redirige en useEffect)
  if (!esAdmin) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando empleados...</p>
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
                  <Users className="w-7 h-7" />
                  Gestión de Empleados
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  {empleados.length} usuarios registrados
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate("/empleados/nuevo")}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <Plus className="w-5 h-5" />
              Nuevo Empleado
            </button>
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

        {/* Info Alert - Solo ADMIN puede ver esto */}
        <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-blue-800">
                <strong>Acceso Administrativo:</strong> Esta sección solo es
                visible para usuarios con rol de ADMIN. Los empleados con rol
                EMPLEADO no pueden acceder a esta página.
              </p>
            </div>
          </div>
        </div>

        {/* Lista de empleados */}
        {empleados.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No hay empleados
            </h3>
            <p className="text-gray-600 mb-6">
              Comienza agregando tu primer empleado
            </p>
            <button
              onClick={() => navigate("/empleados/nuevo")}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <Plus className="w-5 h-5" />
              Agregar Empleado
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {empleados.map((empleado) => (
              <div
                key={empleado.id}
                className="bg-white rounded-lg shadow hover:shadow-lg transition p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        empleado.rol.nombreRol === "ADMIN"
                          ? "bg-red-100"
                          : "bg-blue-100"
                      }`}
                    >
                      {empleado.rol.nombreRol === "ADMIN" ? (
                        <Shield className="w-6 h-6 text-red-600" />
                      ) : (
                        <Users className="w-6 h-6 text-blue-600" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {empleado.nombreCompleto}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                          empleado.rol.nombreRol === "ADMIN"
                            ? "bg-red-100 text-red-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {empleado.rol.nombreRol === "ADMIN" ? (
                          <ShieldAlert className="w-3 h-3" />
                        ) : (
                          <Users className="w-3 h-3" />
                        )}
                        {empleado.rol.nombreRol}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{empleado.email}</span>
                  </div>
                </div>

                {/* Indicador si es el usuario actual */}
                {empleado.id === usuario.id && (
                  <div className="mb-4 p-2 bg-green-50 border border-green-200 rounded text-xs text-green-800 text-center">
                    Tú
                  </div>
                )}

                <div className="flex gap-2 pt-4 border-t">
                  <button
                    onClick={() => navigate(`/empleados/editar/${empleado.id}`)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                  >
                    <Edit className="w-4 h-4" />
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(empleado.id)}
                    disabled={empleado.id === usuario.id}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Trash2 className="w-4 h-4" />
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Empleados;
