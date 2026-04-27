import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Productos from "./pages/Productos";
import ProductoForm from "./pages/ProductoForm";
import Clientes from "./pages/Clientes";
import ClienteForm from "./pages/ClienteForm";
import PuntoVenta from "./pages/PuntoVenta";
import HistorialVentas from "./pages/HistorialVentas";
import Empleados from "./pages/Empleados";
import EmpleadoForm from "./pages/EmpleadoForm";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Ruta raíz redirige a login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Rutas públicas */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Rutas protegidas */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          {/* Rutas de Productos */}
          <Route
            path="/productos"
            element={
              <PrivateRoute>
                <Productos />
              </PrivateRoute>
            }
          />
          <Route
            path="/productos/nuevo"
            element={
              <PrivateRoute>
                <ProductoForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/productos/editar/:id"
            element={
              <PrivateRoute>
                <ProductoForm />
              </PrivateRoute>
            }
          />

          {/* Rutas de Clientes */}
          <Route
            path="/clientes"
            element={
              <PrivateRoute>
                <Clientes />
              </PrivateRoute>
            }
          />
          <Route
            path="/clientes/nuevo"
            element={
              <PrivateRoute>
                <ClienteForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/clientes/editar/:id"
            element={
              <PrivateRoute>
                <ClienteForm />
              </PrivateRoute>
            }
          />

          {/* Ruta del Punto de Venta */}
          <Route
            path="/punto-venta"
            element={
              <PrivateRoute>
                <PuntoVenta />
              </PrivateRoute>
            }
          />

          {/* Ruta del Historial de Ventas */}
          <Route
            path="/historial-ventas"
            element={
              <PrivateRoute>
                <HistorialVentas />
              </PrivateRoute>
            }
          />

          {/* Rutas de Empleados (Solo ADMIN) */}
          <Route
            path="/empleados"
            element={
              <PrivateRoute>
                <Empleados />
              </PrivateRoute>
            }
          />
          <Route
            path="/empleados/nuevo"
            element={
              <PrivateRoute>
                <EmpleadoForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/empleados/editar/:id"
            element={
              <PrivateRoute>
                <EmpleadoForm />
              </PrivateRoute>
            }
          />

          {/* Ruta 404 */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
