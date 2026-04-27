const API_URL = "http://localhost:8080/api";

// Función auxiliar para hacer peticiones
const fetchAPI = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const config = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  };

  // Si hay body y no es FormData, convertir a JSON
  if (config.body && !(config.body instanceof FormData)) {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);

    // Si la respuesta no es ok, lanzar error
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Error: ${response.status}`);
    }

    // Si la respuesta es 204 No Content, retornar null
    if (response.status === 204) {
      return null;
    }

    // Si no hay contenido en la respuesta, retornar null
    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      return null;
    }

    // Intentar parsear JSON
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

// Métodos HTTP
const api = {
  get: (endpoint) => fetchAPI(endpoint, { method: "GET" }),

  post: (endpoint, body) =>
    fetchAPI(endpoint, {
      method: "POST",
      body,
    }),

  put: (endpoint, body) =>
    fetchAPI(endpoint, {
      method: "PUT",
      body,
    }),

  delete: (endpoint) => fetchAPI(endpoint, { method: "DELETE" }),
};

export default api;
