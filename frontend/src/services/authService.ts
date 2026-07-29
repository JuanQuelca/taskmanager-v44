import type { AuthResponse, User } from "../types/auth";
import { apiRequest } from "./apiClient";

export const authService = {
  register: (input: { name: string; email: string; password: string }) =>
    apiRequest<AuthResponse>("/auth/register", { method: "POST", body: JSON.stringify(input) }),
  login: (input: { email: string; password: string }) =>
    apiRequest<AuthResponse>("/auth/login", { method: "POST", body: JSON.stringify(input) }),
  profile: () => apiRequest<User>("/auth/me"),
};
