import { useState, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import usuarioService from "../services/usuarioService";
import { ArrowLeft, Save, Users, Shield } from "lucide-react";

function EmpleadoForm() {
  const { id } = useParams(); // Si hay ID, estamos editando
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    nombreCompleto: "",
    email: "",
    password: "",
    confirmPassword: "",
    rolId: "2", // Por defecto EMPLEADO (ID 2)
  });

  // Verificar si el usuario es ADMIN
  const esAdmin = usuario?.rol?.nombreRol === "ADMIN";

  // Cargar empleado si estamos editando
  const cargarEmpleado = useCallback(async () => {
    try {
      setLoading(true);
      const empleado = await usuarioService.getById(id);
      setFormData({
        nombreCompleto: empleado.nombreCompleto,
        email: empleado.email,
        password: "",
        confirmPassword: "",
        rolId: empleado.rol.id.toString(),
      });
    } catch (err) {
      setError("Error al cargar el empleado");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    // Si no es ADMIN, redirigir
    if (!esAdmin) {
      navigate("/dashboard");
      return;
    }

    if (isEditing) {
      cargarEmpleado();
    }
  }, [esAdmin, isEditing, navigate, cargarEmpleado]);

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

    // Validaciones
    if (!isEditing) {
      // Solo validar contraseña al crear
      if (formData.password.length < 6) {
        setError("La contraseña debe tener al menos 6 caracteres");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError("Las contraseñas no coinciden");
        return;
      }
    } else {
      // Al editar, solo validar si se está cambiando la contraseña
      if (formData.password && formData.password.length < 6) {
        setError("La contraseña debe tener al menos 6 caracteres");
        return;
      }

      if (formData.password && formData.password !== formData.confirmPassword) {
        setError("Las contraseñas no coinciden");
        return;
      }
    }

    setLoading(true);

    try {
      if (isEditing) {
        // Actualizar empleado existente
        const empleadoData = {
          nombreCompleto: formData.nombreCompleto,
          email: formData.email,
          passwordHash: formData.password || null, // Solo enviar si hay nueva contraseña
          negocio: { id: usuario.negocio.id },
          rol: { id: formData.rolId },
        };

        await usuarioService.update(id, empleadoData);
      } else {
        // Crear nuevo empleado (usando el endpoint de registro)
        const nuevoEmpleadoData = {
          nombreCompleto: formData.nombreCompleto,
          email: formData.email,
          password: formData.password,
          negocioId: usuario.negocio.id,
          rolId: parseInt(formData.rolId),
        };

        await usuarioService.registrarEmpleado(nuevoEmpleadoData);
      }

      // Redirigir a la lista de empleados
      navigate("/empleados");
    } catch (err) {
      setError(
        err.message ||
          `Error al ${isEditing ? "actualizar" : "crear"} el empleado`,
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Si no es admin, no mostrar nada
  if (!esAdmin) {
    return null;
  }

  if (loading && isEditing) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando empleado...</p>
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
              onClick={() => navigate("/empleados")}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Users className="w-7 h-7" />
                {isEditing ? "Editar Empleado" : "Nuevo Empleado"}
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                {isEditing
                  ? "Modifica los datos del empleado"
                  : "Completa la información del empleado"}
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
            {/* Nombre Completo */}
            <div>
              <label
                htmlFor="nombreCompleto"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Nombre Completo <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="nombreCompleto"
                name="nombreCompleto"
                value={formData.nombreCompleto}
                onChange={handleChange}
                required
                maxLength={100}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ej: María García López"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                maxLength={100}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ej: maria@email.com"
              />
            </div>

            {/* Contraseña */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Contraseña{" "}
                {!isEditing && <span className="text-red-500">*</span>}
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required={!isEditing}
                minLength={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={
                  isEditing
                    ? "Dejar vacío para no cambiar"
                    : "Mínimo 6 caracteres"
                }
              />
              {isEditing && (
                <p className="mt-1 text-sm text-gray-500">
                  Dejar vacío si no deseas cambiar la contraseña
                </p>
              )}
            </div>

            {/* Confirmar Contraseña */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Confirmar Contraseña{" "}
                {!isEditing && <span className="text-red-500">*</span>}
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required={!isEditing || !!formData.password}
                minLength={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={
                  isEditing
                    ? "Dejar vacío para no cambiar"
                    : "Confirmar contraseña"
                }
              />
            </div>

            {/* Rol */}
            <div>
              <label
                htmlFor="rolId"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Rol <span className="text-red-500">*</span>
              </label>
              <select
                id="rolId"
                name="rolId"
                value={formData.rolId}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="1">ADMIN - Acceso completo</option>
                <option value="2">EMPLEADO - Acceso limitado</option>
              </select>
              <p className="mt-1 text-sm text-gray-500">
                <strong>ADMIN:</strong> Puede gestionar empleados, productos,
                clientes y ventas.
                <br />
                <strong>EMPLEADO:</strong> Solo puede realizar ventas y ver
                productos/clientes.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate("/empleados")}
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
                    : "Crear Empleado"}
              </button>
            </div>
          </form>
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-2">Información sobre Roles:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <strong>ADMIN:</strong> Tiene acceso completo a todas las
                  funcionalidades del sistema, incluyendo gestión de empleados.
                </li>
                <li>
                  <strong>EMPLEADO:</strong> Solo puede acceder al punto de
                  venta, ver productos y clientes. No puede gestionar empleados
                  ni modificar configuraciones.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default EmpleadoForm;
