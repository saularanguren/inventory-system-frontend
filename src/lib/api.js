import { API_URL, getToken, clearSession, LOGIN_PATH } from "./auth.js";

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

// Convierte el error de FastAPI en un texto legible
function errorMessage(data, status) {
  const detail = data?.detail;
  if (Array.isArray(detail)) return detail.map((e) => e.msg).join(", ");
  if (typeof detail === "string") return detail;
  return `Error ${status}`;
}

// Uso: await apiFetch("/products")
//      await apiFetch("/config/inventory", { method: "PUT", body: { ... } })
export async function apiFetch(path, { method = "GET", body } = {}) {
  const headers = { Authorization: `Bearer ${getToken()}` };
  if (body !== undefined) headers["Content-Type"] = "application/json";

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("No se pudo conectar con el servidor.", 0);
  }

  // Token vencido o usuario desactivado: se cierra la sesión
  if (response.status === 401) {
    clearSession();
    window.location.href = LOGIN_PATH;
    throw new ApiError("Sesión expirada", 401);
  }

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(errorMessage(data, response.status), response.status);
  }
  return data;
}