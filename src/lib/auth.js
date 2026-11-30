export const LOGIN_PATH = "/";

export const API_URL = import.meta.env.PUBLIC_API_URL;

const TOKEN_KEY = "auth_token";

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function saveSession(token) {
    localStorage.setItem(TOKEN_KEY, token);
}

export function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem("user_role");
    localStorage.removeItem("user_email");
}

export function logout() {
    clearSession();
    window.location.href = "/";
}

export function homeFor(role) {
    // return role === "ADMIN" ? "/admin/dashboard" : "/employee/dashboard";
    return "/dashboard";
}

// Convierte el error de la API en un texto legible
function errorMessage(data) {
    const detail = data?.detail;
    if (Array.isArray(detail)) {
        return detail.map((e) => e.msg).join(", ");
    }
    return typeof detail === "string" ? detail : "Error al iniciar sesión";
}

// Inicia sesión: guarda el token y devuelve el usuario { id, username, email, role, is_active }
export async function login(email, password) {
    let response;
    try {
        response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
    } catch {
        throw new Error("No se pudo conectar con el servidor.");
    }

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(errorMessage(data));
    }

    // Si falta algo, fallamos con un error en vez de "adivinar" un rol
    if (!data.access_token || !data.user?.role) {
        throw new Error("Respuesta inesperada del servidor.");
    }

    saveSession(data.access_token);
    return data.user;
}

// Devuelve el usuario de la sesión actual o null si no hay sesión válida
export async function fetchCurrentUser() {
    const token = getToken();
    if (!token) return null;

    try {
        const res = await fetch(`${API_URL}/auth/me`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401) {
            // token vencido o usuario desactivado
            clearSession(); 
            return null;
        }
        return res.ok ? await res.json() : null;
    } catch {
        // el servidor no respondió
        return null; 
    }
}