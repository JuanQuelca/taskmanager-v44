import { API_URL } from "../config/env";
import { authStorage } from "./authStorage";

export async function apiRequest<T>(path: string, options?: RequestInit): Promise<T> {
  const token = authStorage.getToken();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Error inesperado" }));
    if (response.status === 401) authStorage.clear();
    throw new Error(error.message ?? "No se pudo completar la operación");
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
