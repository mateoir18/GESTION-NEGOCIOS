# 🚀 Gestión Negocios - Fullstack App

Sistema integral de gestión de negocios (ERP) desarrollado con una arquitectura desacoplada y un modelo **Multi-inquilino (Multi-tenant)**. Este proyecto permite administrar múltiples entidades comerciales de forma independiente, centralizando la gestión de inventarios, ventas y usuarios bajo un entorno seguro.

## 🛠️ Tecnologías Utilizadas

### **Backend (API REST)**

- **Java 17** con **Spring Boot 4.0.1**.
- **Spring Security & JWT**: Autenticación y autorización basada en tokens para rutas protegidas.
- **Spring Data JPA**: Gestión de persistencia y relaciones relacionales mediante Hibernate.
- **PostgreSQL**: Motor de base de datos relacional (configurado para Supabase).
- **Dotenv**: Gestión segura de credenciales mediante variables de entorno.
- **Maven**: Gestor de dependencias.

### **Frontend (UI)**

- **React 19**: Biblioteca principal para una interfaz de usuario moderna.
- **Vite**: Herramienta de construcción ultra rápida para el desarrollo.
- **React Router Dom**: Gestión de navegación y rutas de la aplicación.
- **Tailwind CSS**: Framework de utilidades para un diseño responsivo y estilizado.
- **Lucide React**: Set de iconos vectoriales ligeros.

---

## 🚀 Funcionalidades Principales

El sistema organiza la lógica de negocio en torno a la entidad **Negocio**, que actúa como el eje central de todos los recursos:

- **Gestión Multi-negocio**: Registro de empresas con CIF/NIF único y auditoría de fecha de creación.
- **Control de Inventario**:
  - Gestión de productos con código SKU único.
  - Control de **Stock Actual** y definición de **Stock Mínimo** para alertas de reposición.
- **Sistema de Ventas y Facturación**:
  - Registro de transacciones vinculadas a clientes y empleados.
  - **Integridad de Precios**: El sistema almacena el precio unitario histórico en cada venta para evitar que cambios futuros en los precios del catálogo alteren los registros antiguos.
  - Cálculo automático de subtotales por producto y totales de venta.
- **Seguridad Avanzada (RBAC)**:
  - Control de acceso basado en roles: `ADMIN` y `EMPLEADO`.
  - Encriptación de contraseñas con **BCrypt** (hashes de 60 caracteres).
- **Cartera de Clientes**: Gestión centralizada de clientes por cada negocio.

---

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Java JDK 17** o superior.
- **Node.js** (v18 o superior) y **npm**.
- Una instancia de **PostgreSQL** activa.

---

## 🔧 Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone [https://github.com/tu-usuario/gestion-negocios.git](https://github.com/tu-usuario/gestion-negocios.git)
cd gestion-negocios
```

---

### 2. Configuración del Backend

Dirígete a la carpeta backend/. Debes crear un archivo .env para que Spring Boot cargue las credenciales de tu base de datos:

```env
DB_URL=jdbc:postgresql://tu-host:5432/nombre-db
DB_USERNAME=tu-usuario
DB_PASSWORD=tu-password
JWT_SECRET=tu-clave-secreta-para-jwt
JWT_EXPIRATION=86400000
```

Ejecución:

```bash
./mvnw spring-boot:run
```

La API estará disponible en http://localhost:8080.

---

### 3. Configuracion del Frontend

Dirígete a la carpeta frontend/:

# Instalar dependencias

```bash
npm install
```

# Iniciar en modo desarrollo

```bash
npm run dev
```

 La aplicación se servirá por defecto en http://localhost:5173

### Estructura del proyecto

```bash

GESTION NEGOCIOS/
├── backend/            # Proyecto Spring Boot (API REST)
│   ├── src/            # Código fuente y entidades JPA
│   ├── pom.xml         # Dependencias de Maven
│   └── .env            # Variables de entorno (Sensible)
└── frontend/           # Proyecto React (Vite)
    ├── src/            # Componentes, Hooks y Vistas
    ├── package.json    # Dependencias de Node
    └── tailwind.config.js
```
